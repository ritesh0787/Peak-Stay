@echo off
REM PeakStay AWS Deployment Script for Windows
REM Usage: deploy-aws.bat [bucket-name]
REM Example: deploy-aws.bat peakstay-website

setlocal enabledelayedexpansion

set BUCKET_NAME=%1
if "%BUCKET_NAME%"=="" set BUCKET_NAME=peakstay-website
set REGION=us-east-1

echo ================================
echo PeakStay AWS Deployment Script
echo ================================
echo.

WHERE aws >nul 2>nul
if %ERRORLEVEL% neq 0 (
    echo X AWS CLI is not installed.
    echo Install from: https://aws.amazon.com/cli/
    pause
    exit /b 1
)

echo + AWS CLI found
echo Deploying to bucket: %BUCKET_NAME%
echo Region: %REGION%
echo.

REM Step 1: Check/Create S3 bucket
echo Step 1: Creating S3 bucket...
aws s3api head-bucket --bucket %BUCKET_NAME% 2>nul
if %ERRORLEVEL% neq 0 (
    aws s3 mb s3://%BUCKET_NAME% --region %REGION%
    echo + Bucket created
) else (
    echo ~ Bucket already exists. Skipping...
)

REM Step 2: Set bucket policy
echo Step 2: Setting bucket policy...
(
echo {
echo     "Version": "2012-10-17",
echo     "Statement": [
echo         {
echo             "Sid": "PublicReadGetObject",
echo             "Effect": "Allow",
echo             "Principal": "*",
echo             "Action": "s3:GetObject",
echo             "Resource": "arn:aws:s3:::%BUCKET_NAME%/*"
echo         }
echo     ]
echo }
) > bucket-policy.json

aws s3api put-bucket-policy --bucket %BUCKET_NAME% --policy file://bucket-policy.json
del bucket-policy.json >nul 2>nul
echo + Bucket policy applied

REM Step 3: Enable static website hosting
echo Step 3: Enabling static website hosting...
aws s3 website s3://%BUCKET_NAME% --index-document index.html --error-document index.html
echo + Static hosting enabled

REM Step 4: Upload files
echo Step 4: Uploading website files...
aws s3 sync . s3://%BUCKET_NAME% ^
    --exclude ".git/*" ^
    --exclude "deploy-aws.*" ^
    --exclude "*.md" ^
    --storage-class STANDARD ^
    --delete
echo + Files uploaded successfully

REM Get website URL
echo.
echo = Deploy Complete!
echo.
echo Your website is live at:
echo   http://%BUCKET_NAME%.s3-website-%REGION%.amazonaws.com
echo.
echo Notes:
echo   - Website may take 1-2 minutes to become available
echo   - Add custom domain? Update bucket config and create CloudFront distribution
echo   - Need HTTPS? Use CloudFront CDN (see README.md)
echo.
echo Estimated monthly cost: $0.50/month (S3 only)
echo.
pause

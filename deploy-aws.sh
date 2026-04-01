#!/bin/bash

# PeakStay AWS Deployment Script
# Usage: ./deploy-aws.sh [bucket-name]
# Example: ./deploy-aws.sh peakstay-website

set -e

# Configuration
BUCKET_NAME=${1:-peakstay-website}
REGION="us-east-1"  # Change to your preferred region

echo "================================"
echo "PeakStay AWS Deployment Script"
echo "================================"
echo ""

# Check if AWS CLI is installed
if ! command -v aws &> /dev/null; then
    echo "❌ AWS CLI is not installed."
    echo "Install from: https://aws.amazon.com/cli/"
    exit 1
fi

# Check AWS credentials
if ! aws sts get-caller-identity &> /dev/null; then
    echo "❌ AWS credentials not configured."
    echo "Run: aws configure"
    exit 1
fi

echo "✅ AWS CLI found and credentials valid"
echo "Deploying to bucket: $BUCKET_NAME"
echo "Region: $REGION"
echo ""

# Step 1: Create S3 bucket if it doesn't exist
echo "📦 Step 1: Creating S3 bucket..."
if aws s3api head-bucket --bucket "$BUCKET_NAME" 2>/dev/null; then
    echo "   Bucket already exists. Skipping..."
else
    aws s3 mb "s3://$BUCKET_NAME" --region "$REGION"
    echo "   ✅ Bucket created"
fi

# Step 2: Set bucket policy for public read access
echo "🔒 Step 2: Setting bucket policy..."
cat > bucket-policy.json << EOF
{
    "Version": "2012-10-17",
    "Statement": [
        {
            "Sid": "PublicReadGetObject",
            "Effect": "Allow",
            "Principal": "*",
            "Action": "s3:GetObject",
            "Resource": "arn:aws:s3:::${BUCKET_NAME}/*"
        }
    ]
}
EOF

aws s3api put-bucket-policy --bucket "$BUCKET_NAME" --policy file://bucket-policy.json
rm bucket-policy.json
echo "   ✅ Bucket policy applied"

# Step 3: Enable static website hosting
echo "🌐 Step 3: Enabling static website hosting..."
aws s3 website "s3://$BUCKET_NAME" --index-document index.html --error-document index.html
echo "   ✅ Static hosting enabled"

# Step 4: Upload files
echo "📤 Step 4: Uploading website files..."
aws s3 sync . "s3://$BUCKET_NAME" \
    --exclude ".git/*" \
    --exclude "deploy-aws.sh" \
    --exclude "*.md" \
    --storage-class STANDARD \
    --delete
echo "   ✅ Files uploaded successfully"

# Step 5: Get website URL
ENDPOINT="http://$BUCKET_NAME.s3-website-$REGION.amazonaws.com"
echo ""
echo "✅ Deploy Complete!"
echo ""
echo "🌍 Your website is live at:"
echo "   $ENDPOINT"
echo ""
echo "📝 Notes:"
echo "   - Website may take 1-2 minutes to become available"
echo "   - Add custom domain? Update bucket config and create CloudFront distribution"
echo "   - Need HTTPS? Use CloudFront CDN (see README.md)"
echo ""
echo "💰 Estimated monthly cost: $0.50/month (S3 only)"
echo ""
echo "To update the site, run this script again."

# Set the Terraform and provider versions this project can use.
terraform {
  # Allow Terraform 1.15 or newer, but not version 2.
  required_version = ">= 1.15.0, < 2.0.0"

  required_providers {
    aws = {
      # Download the official AWS provider from HashiCorp.
      source = "hashicorp/aws"

      # Allow AWS provider versions 6.x.
      # .terraform.lock.hcl records the selected version.
      version = "~> 6.0"
    }
  }
}

# Tell the AWS provider where to work and which credentials to use.
provider "aws" {
  # Use the Northern Virginia AWS region.
  region = "us-east-1"

  # Use your locally configured AWS profile.
  # Credentials are not stored in this Terraform file.
  profile = "waypoint-dev"
}

# Create an S3 bucket to store the website files.
# "frontend" is Terraform's local label for this resource.
resource "aws_s3_bucket" "frontend" {
  # The actual bucket name in AWS; it must be globally unique.
  bucket = "waypoint-servicedesk-dev-coreyhowarth"

  # Labels that help identify the bucket in AWS.
  tags = {
    Name        = "Waypoint ServiceDesk Frontend"
    Project     = "Waypoint ServiceDesk"
    Environment = "dev"
  }
}

# Protect the bucket against public access.
resource "aws_s3_bucket_public_access_block" "frontend" {
  # Attach these protections to the bucket defined above.
  bucket = aws_s3_bucket.frontend.id

  # Reject new public permissions set through access control lists (ACLs).
  block_public_acls = true

  # Ignore public permissions in any existing ACLs.
  ignore_public_acls = true

  # Reject new bucket policies that grant public access.
  block_public_policy = true

  # Restrict access if the bucket has a public policy.
  restrict_public_buckets = true
}

# Define how CloudFront authenticates its requests to S3.
# We will attach this OAC to the CloudFront distribution.
resource "aws_cloudfront_origin_access_control" "frontend" {
  # A descriptive name for this access control in AWS.
  name = "waypoint-servicedesk-dev"

  description = "CloudFront access to the private frontend bucket"

  # The source of the files is an S3 bucket.
  origin_access_control_origin_type = "s3"

  # Sign every request CloudFront sends to the origin.
  signing_behavior = "always"

  # Use AWS Signature Version 4 to authenticate those requests.
  signing_protocol = "sigv4"
}

# CloudFront delivers the website to visitors from the private S3 bucket.
resource "aws_cloudfront_distribution" "frontend" {
  # Turn on the distribution.
  enabled = true

  # Load index.html when someone visits the website's root URL.
  default_root_object = "index.html"

  # Use a limited set of edge locations to help reduce delivery costs.
  # This is not a spending limit.
  price_class = "PriceClass_100"

  # An "origin" is where CloudFront gets the original website files.
  origin {
    # Use the S3 bucket's regional address.
    domain_name = aws_s3_bucket.frontend.bucket_regional_domain_name

    # Give this origin a label used elsewhere in this configuration.
    origin_id = "frontend-s3"

    # Attach the OAC so CloudFront signs requests to S3.
    # A bucket policy is still needed to grant access.
    origin_access_control_id = aws_cloudfront_origin_access_control.frontend.id
  }

  # Define how CloudFront handles requests from website visitors.
  default_cache_behavior {
    # Send requests to the origin with this matching label.
    target_origin_id = "frontend-s3"

    # Redirect unencrypted HTTP requests to secure HTTPS.
    viewer_protocol_policy = "redirect-to-https"

    # Allow visitors to retrieve files or request their metadata.
    allowed_methods = ["GET", "HEAD"]

    # Cache these responses so CloudFront can reuse them.
    cached_methods = ["GET", "HEAD"]

    # Control which request details CloudFront forwards to S3.
    forwarded_values {
      # Ignore URL query parameters, such as ?theme=light.
      query_string = false

      # Do not forward browser cookies to S3.
      cookies {
        forward = "none"
      }
    }
  }

  # Do not block visitors based on their country.
  restrictions {
    geo_restriction {
      restriction_type = "none"
    }
  }

  # Enable HTTPS using the certificate for the CloudFront domain.
  # A custom domain would need its own certificate configuration.
  viewer_certificate {
    cloudfront_default_certificate = true
  }

  # Labels that help identify this resource in AWS.
  tags = {
    Name        = "Waypoint ServiceDesk Frontend"
    Project     = "Waypoint ServiceDesk"
    Environment = "dev"
  }
}

# Allow our CloudFront distribution to read website files
resource "aws_s3_bucket_policy" "frontend" {
  # Attach this policy to our existing S3 bucket.
  bucket = aws_s3_bucket.frontend.id

  # Convert this Terraform object into the JSON policy AWS expects.
  policy = jsonencode({
    # AWS policy language version, not today's date.
    Version = "2012-10-17"

    Statement = [{
      # A descriptive label for this permission.
      Sid    = "AllowCloudFrontReadOnly"
      Effect = "Allow"

      # Grant permission to the CloudFront service.
      Principal = {
        Service = "cloudfront.amazonaws.com"
      }

      # Allow reading files, but not uploading or deleting them.
      Action = "s3:GetObject"

      # Apply this permission to all files inside our bucket.
      # The /* means objects inside the bucket.
      Resource = "${aws_s3_bucket.frontend.arn}/*"

      # Limit this permission to OUR CloudFront distribution.
      Condition = {
        StringEquals = {
          "AWS:SourceArn" = aws_cloudfront_distribution.frontend.arn
        }
      }
    }]
  })
}

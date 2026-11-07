terraform {
  required_version = ">= 1.15.0, < 2.0.0"

  required_providers {
    aws = {
      source  = "hashicorp/aws"
      version = "~> 6.0"
    }
  }
}

provider "aws" {
  region  = "us-east-1"
  profile = "waypoint-dev"
}

resource "aws_s3_bucket" "frontend" {
  bucket = "waypoint-servicedesk-dev-coreyhowarth"

  tags = {
    Name        = "Waypoint ServiceDesk Frontend"
    Project     = "Waypoint ServiceDesk"
    Environment = "dev"
  }
}

resource "aws_s3_bucket_public_access_block" "frontend" {
  bucket = aws_s3_bucket.frontend.id

  block_public_acls       = true
  ignore_public_acls      = true
  block_public_policy     = true
  restrict_public_buckets = true
}
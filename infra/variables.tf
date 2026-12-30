variable "aws_region" {
  description = "AWS region to deploy into"
  type        = string
  default     = "us-east-1"
}

variable "project_name" {
  description = "Name used to prefix and tag all resources"
  type        = string
  default     = "note-keeper"
}

variable "environment" {
  description = "Deployment environment (dev, prod, ...)"
  type        = string
  default     = "dev"
}
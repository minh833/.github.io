variable "aws_region" {
  description = "AWS deployment region"
  type        = string
  default     = "us-east-1"
}

variable "environment" {
  description = "Deployment environment name (production, staging, sandbox)"
  type        = string
  default     = "production"
}

variable "vpc_id" {
  description = "Enterprise VPC ID"
  type        = string
  default     = "vpc-0123456789abcdef0"
}

variable "private_subnet_ids" {
  description = "List of private subnet IDs for Kubernetes pods and database instances"
  type        = list(string)
  default     = ["subnet-01111111", "subnet-02222222", "subnet-03333333"]
}

variable "db_master_password" {
  description = "Master password for Amazon RDS PostgreSQL cluster"
  type        = string
  sensitive   = true
  default     = "EnterpriseSecretMasterPwd2026!"
}

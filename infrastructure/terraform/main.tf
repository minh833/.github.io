terraform {
  required_version = ">= 1.5.0"
  required_providers {
    aws = {
      source  = "hashicorp/aws"
      version = "~> 5.40"
    }
    cloudflare = {
      source  = "cloudflare/cloudflare"
      version = "~> 4.25"
    }
  }
}

provider "aws" {
  region = var.aws_region
}

# 1. Multi-Region AWS EKS Kubernetes Cluster
module "eks" {
  source          = "terraform-aws-modules/eks/aws"
  version         = "~> 20.0"
  cluster_name    = "agi-company-os-eks-${var.environment}"
  cluster_version = "1.29"
  vpc_id          = var.vpc_id
  subnet_ids      = var.private_subnet_ids

  eks_managed_node_groups = {
    enterprise_workers = {
      min_size       = 6
      max_size       = 60
      desired_size   = 12
      instance_types = ["c6i.4xlarge", "m6i.4xlarge"]
      capacity_type  = "ON_DEMAND"
    }
    gpu_inference_pool = {
      min_size       = 2
      max_size       = 16
      desired_size   = 4
      instance_types = ["g5.4xlarge"] # NVIDIA A10G / A100 GPU compute nodes
      capacity_type  = "ON_DEMAND"
    }
  }
}

# 2. Amazon RDS PostgreSQL Cluster (Multi-AZ)
resource "aws_db_instance" "postgres_cluster" {
  identifier                  = "agi-enterprise-postgres-${var.environment}"
  engine                      = "postgres"
  engine_version              = "16.1"
  instance_class              = "db.r6g.2xlarge"
  allocated_storage           = 500
  max_allocated_storage       = 5000
  storage_type                = "gp3"
  multi_az                    = true
  db_name                     = "agi_enterprise_db"
  username                    = "agi_master"
  password                    = var.db_master_password
  publicly_accessible         = false
  skip_final_snapshot         = false
  final_snapshot_identifier   = "agi-enterprise-postgres-final-snap"
  backup_retention_period     = 35 # 35-day automated backup retention
  storage_encrypted           = true
  kms_key_id                  = aws_kms_key.agi_key.arn
}

# 3. Amazon MSK Kafka Cluster (Event Bus)
resource "aws_msk_cluster" "kafka_bus" {
  cluster_name           = "agi-enterprise-msk-${var.environment}"
  kafka_version          = "3.6.0"
  number_of_broker_nodes = 3

  broker_node_group_info {
    instance_type   = "kafka.m5.large"
    client_subnets  = var.private_subnet_ids
    security_groups = [aws_security_group.msk_sg.id]
    storage_info {
      ebs_storage_info {
        volume_size = 500
      }
    }
  }

  encryption_info {
    encryption_at_rest_kms_key_arn = aws_kms_key.agi_key.arn
    encryption_in_transit {
      client_broker = "TLS"
      in_cluster    = true
    }
  }
}

# 4. Amazon ElastiCache Redis Cluster (v7)
resource "aws_elasticache_replication_group" "redis_cluster" {
  replication_group_id       = "agi-redis-${var.environment}"
  description                = "AGI Enterprise Redis Cluster v7"
  node_type                  = "cache.r6g.xlarge"
  port                       = 6379
  parameter_group_name       = "default.redis7.cluster.on"
  automatic_failover_enabled = true
  num_node_groups            = 3
  replicas_per_node_group    = 2
  at_rest_encryption_enabled = true
  transit_encryption_enabled = true
  kms_key_id                 = aws_kms_key.agi_key.arn
}

# 5. AWS KMS Customer Managed Key for Zero-Trust Encryption at Rest
resource "aws_kms_key" "agi_key" {
  description             = "AGI Company OS Enterprise Master Key"
  deletion_window_in_days = 30
  enable_key_rotation     = true
}

resource "aws_security_group" "msk_sg" {
  name        = "agi-msk-sg"
  description = "Security group for MSK Kafka broker"
  vpc_id      = var.vpc_id
}

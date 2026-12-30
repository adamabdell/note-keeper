variable "name" {
  description = "Prefix for resource names (e.g. note-keeper-dev)"
  type        = string
}

variable "vpc_id" {
  description = "VPC the database lives in"
  type        = string
}

variable "subnet_ids" {
  description = "Private subnets for the DB subnet group (at least 2 AZs)"
  type        = list(string)
}

variable "db_name" {
  description = "Name of the database created inside Postgres"
  type        = string
  default     = "keeper_notes"
}

variable "db_username" {
  description = "Master username (the password is generated and stored by RDS)"
  type        = string
  default     = "notes_admin"
}

variable "engine_version" {
  description = "PostgreSQL major version (matches local dev)"
  type        = string
  default     = "17"
}

variable "instance_class" {
  description = "Instance size"
  type        = string
  default     = "db.t4g.micro"
}
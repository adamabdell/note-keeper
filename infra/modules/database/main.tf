# Which subnets RDS is allowed to place the database in
resource "aws_db_subnet_group" "this" {
  name       = "${var.name}-db-subnets"
  subnet_ids = var.subnet_ids

  tags = {
    Name = "${var.name}-db-subnets"
  }
}

# Firewall around the database. No inbound rules yet = nobody can connect.
resource "aws_security_group" "db" {
  name        = "${var.name}-db-sg"
  description = "Access to the Postgres database"
  vpc_id      = var.vpc_id

  tags = {
    Name = "${var.name}-db-sg"
  }
}

resource "aws_db_instance" "this" {
  identifier = "${var.name}-postgres"

  # Engine
  engine         = "postgres"
  engine_version = var.engine_version
  instance_class = var.instance_class

  # Storage
  allocated_storage = 20
  storage_type      = "gp3"
  storage_encrypted = true

  # Database + credentials
  db_name                     = var.db_name
  username                    = var.db_username
  manage_master_user_password = true # RDS creates the password and stores it in Secrets Manager

  # Network
  db_subnet_group_name   = aws_db_subnet_group.this.name
  vpc_security_group_ids = [aws_security_group.db.id]
  publicly_accessible    = false
  multi_az               = false

  # Backups / maintenance
  backup_retention_period    = 1
  auto_minor_version_upgrade = true
  apply_immediately          = true

  # Dev-only settings: make "terraform destroy" quick and clean
  deletion_protection = false
  skip_final_snapshot = true

  tags = {
    Name = "${var.name}-postgres"
  }
}
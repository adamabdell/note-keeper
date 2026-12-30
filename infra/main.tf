locals {
  name_prefix = "${var.project_name}-${var.environment}"
}

module "network" {
  source = "./modules/network"

  name = local.name_prefix
}

module "database" {
  source = "./modules/database"

  name       = local.name_prefix
  vpc_id     = module.network.vpc_id
  subnet_ids = module.network.private_subnet_ids
}
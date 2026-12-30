terraform {
  backend "s3" {
    bucket       = "note-keeper-tfstate-953138073351"
    key          = "dev/terraform.tfstate"
    region       = "us-east-1"
    encrypt      = true
    use_lockfile = true
  }
}
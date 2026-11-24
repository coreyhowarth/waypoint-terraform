# Tell RDS which subnets it can use for the Waypoint database. 
resource "aws_db_subnet_group" "database" {
  name        = "waypoint-servicedesk-dev-database"
  description = "Private subnets for the Waypoint ServiceDesk dev database"

  subnet_ids = [
    aws_subnet.database_a.id,
    aws_subnet.database_b.id
  ]

  tags = {
    Name        = "waypoint-service-dev-database"
    Project     = "Waypoint ServiceDesk"
    Environment = "dev"
  }
}

resource "aws_db_instance" "database" {
  # Name shown in the AWS RDS console. 
  identifier = "waypoint-servicedesk-dev-db"

  # Run PostgreSQL and create an initial database named waypoint. 
  engine  = "postgres"
  db_name = "waypoint"
  port    = 5432

  # Place RDS in the database subnets and attach the PostgreSQL security group. 
  db_subnet_group_name   = aws_db_subnet_group.database.name
  vpc_security_group_ids = [aws_security_group.database.id]
  publicly_accessible    = false

  # Use a small, single-AZ instanse for development. 
  instance_class = "db.t4g.micro"
  multi_az       = false

  # Allocate 20 GiB of encrypted general-purpose SSD storage. 
  allocated_storage = 20
  storage_type      = "gp3"
  storage_encrypted = true

  # Let RDS geneate and manage the administrator password in Secrets Manager. 
  username                    = "waypoint_admin"
  manage_master_user_password = true

  backup_retention_period   = 7
  skip_final_snapshot       = false
  final_snapshot_identifier = "waypoint-servicedesk-dev-db-final"

  tags = {
    Name        = "waypoint-servicedesk-dev-db"
    Project     = "Waypoint ServiceDesk"
    Environment = "dev"
  }
}


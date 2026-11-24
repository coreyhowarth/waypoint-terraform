# Attach this group to the backend API when created. 
resource "aws_security_group" "api" {
  name        = "waypoint-servicedesk-dev-api"
  description = "Backend API for Waypoint Servidesk"
  vpc_id      = aws_vpc.backend.id

  tags = {
    Name        = "waypoint-servicedesk-dev-api"
    Project     = "Waypoint ServiceDesk"
    Environment = "dev"
  }
}

# Attach this group to the PostgreSQL instance when created. 
resource "aws_security_group" "database" {
  name        = "waypoint-servicedesk-dev-database"
  description = "PostgreSQL database for Waypoint ServiceDesk"
  vpc_id      = aws_vpc.backend.id

  tags = {
    Name        = "waypoint-servicedesk-dev-database"
    Project     = "Waypoint ServiceDesk"
    Environment = "dev"
  }
}

# Let the API open a PostgreSQL connection to the database. 
resource "aws_vpc_security_group_egress_rule" "api_to_database" {
  security_group_id            = aws_security_group.api.id
  referenced_security_group_id = aws_security_group.database.id
  ip_protocol                  = "tcp"
  from_port                    = 5432
  to_port                      = 5432
}

# Let the database accept that connection from the API. 
resource "aws_vpc_security_group_ingress_rule" "database_from_api" {
  security_group_id            = aws_security_group.database.id
  referenced_security_group_id = aws_security_group.api.id
  ip_protocol                  = "tcp"
  from_port                    = 5432
  to_port                      = 5432
}

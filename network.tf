# Create a private network for our backend resources. 
resource "aws_vpc" "backend" {

  # The address range available inside this network.
  cidr_block = "10.20.0.0/16"

  # Allow resources to resolve DNS names into IP addresses. 
  enable_dns_support = true

  # Enable DNS hostname support in this network.
  enable_dns_hostnames = true

  # Labels that make the network easy to identify in AWS.
  tags = {
    Name        = "waypoint-servicedesk-dev"
    Project     = "Waypoint ServiceDesk"
    Environment = "dev"
  }
}

# Read the availability Zones available to this AWS account and region.
data "aws_availability_zones" "available" {
  state = "available"
}

# Create the first subnet for our database network.
resource "aws_subnet" "database_a" {

  # Place this subnet inside the VPC we defined earlier. 
  vpc_id = aws_vpc.backend.id

  # Give this subnet a smaller address range within the VPC. 
  cidr_block = "10.20.1.0/24"

  # Place it in the first available Availability Zone.
  availability_zone = data.aws_availability_zones.available.names[0]

  # Do not automastically assign public IPv4 addresses to new instances. 
  map_public_ip_on_launch = false

  # Labels to help identify the subnet(s) in AWS. 
  tags = {
    Name        = "waypoint-servicedesk-dev-database-a"
    Project     = "Waypoint ServiceDesk"
    Environment = "dev"
  }
}

# Create the second subnet for our databse network. 
resource "aws_subnet" "database_b" {

  # Use the same VPC as the first subnet. 
  vpc_id = aws_vpc.backend.id

  # Use a different address range so the two subnets do not overlap. 
  cidr_block = "10.20.2.0/24"

  # Select the second available Availability Zone. 
  availability_zone = data.aws_availability_zones.available.names[1]

  # Do not automatically assign public IPv4 addresses to new instances. 
  map_public_ip_on_launch = false

  # Labels to help us identify this subnet in AWS. 
  tags = {
    Name        = "waypoint-servicedesk-dev-database-b"
    Project     = "Waypoint ServiceDesk"
    Environment = "dev"
  }
}

# Define routing for the private database subnets. 
resource "aws_route_table" "database" {

  # Create this route table inside the backend VPC.
  vpc_id = aws_vpc.backend.id

  # AWS automatically includes a local route for communication within the VPC.
  # We are not adding a route to an internet gateway or NAT gateway.

  tags = {
    Name        = "waypoint-servicedesk-dev-database"
    Project     = "Waypoint ServiceDesk"
    Environment = "dev"
  }
}

# Make the first database subnet use our private route table. 
resource "aws_route_table_association" "database_a" {

  # The subnet whose traffic we want to route.
  subnet_id = aws_subnet.database_a.id

  # The route table that this subnet will use. 
  route_table_id = aws_route_table.database.id
}

# Make the second database subnet use the same private route table
resource "aws_route_table_association" "database_b" {

  subnet_id = aws_subnet.database_b.id

  route_table_id = aws_route_table.database.id
}

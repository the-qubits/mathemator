#!/bin/bash

# Mathemator Deployment Script
# This script sets up and deploys the Mathemator application

set -e

echo "🚀 Starting Mathemator deployment..."

# Colors for output
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
BLUE='\033[0;34m'
NC='\033[0m' # No Color

# Function to print colored output
print_status() {
    echo -e "${BLUE}[INFO]${NC} $1"
}

print_success() {
    echo -e "${GREEN}[SUCCESS]${NC} $1"
}

print_warning() {
    echo -e "${YELLOW}[WARNING]${NC} $1"
}

print_error() {
    echo -e "${RED}[ERROR]${NC} $1"
}

# Check if Docker is installed
check_docker() {
    print_status "Checking Docker installation..."
    if ! command -v docker &> /dev/null; then
        print_error "Docker is not installed. Please install Docker first."
        exit 1
    fi
    
    if ! command -v docker-compose &> /dev/null; then
        print_error "Docker Compose is not installed. Please install Docker Compose first."
        exit 1
    fi
    
    print_success "Docker and Docker Compose are installed"
}

# Check if environment file exists
check_env() {
    print_status "Checking environment configuration..."
    if [ ! -f "env.example" ]; then
        print_error "env.example file not found. Please ensure it exists."
        exit 1
    fi
    
    if [ ! -f ".env" ]; then
        print_warning ".env file not found. Creating from template..."
        cp env.example .env
        print_warning "Please edit .env file with your actual configuration values"
        print_warning "Especially set your OPENAI_API_KEY"
        read -p "Press Enter after editing .env file..."
    fi
    
    print_success "Environment configuration ready"
}

# Create necessary directories
create_directories() {
    print_status "Creating necessary directories..."
    mkdir -p animations logs ssl
    print_success "Directories created"
}

# Build and start services
deploy_services() {
    print_status "Building and starting services..."
    
    # Stop existing services
    docker-compose down --remove-orphans
    
    # Build and start services
    docker-compose up -d --build
    
    print_success "Services started successfully"
}

# Wait for services to be ready
wait_for_services() {
    print_status "Waiting for services to be ready..."
    
    # Wait for backend
    print_status "Waiting for backend service..."
    until curl -f http://localhost:5000/ > /dev/null 2>&1; do
        sleep 5
    done
    print_success "Backend service is ready"
    
    # Wait for frontend
    print_status "Waiting for frontend service..."
    until curl -f http://localhost:3000/ > /dev/null 2>&1; do
        sleep 5
    done
    print_success "Frontend service is ready"
}

# Show deployment status
show_status() {
    print_status "Checking service status..."
    docker-compose ps
    
    echo ""
    print_success "🎉 Mathemator deployment completed successfully!"
    echo ""
    echo "🌐 Frontend: http://localhost:3000"
    echo "🔧 Backend API: http://localhost:5000"
    echo "📊 Redis: localhost:6379"
    echo ""
    echo "📝 Next steps:"
    echo "1. Open http://localhost:3000 in your browser"
    echo "2. Make sure your OPENAI_API_KEY is set in .env file"
    echo "3. Start creating animations!"
    echo ""
    echo "📚 Useful commands:"
    echo "  View logs: docker-compose logs -f"
    echo "  Stop services: docker-compose down"
    echo "  Restart services: docker-compose restart"
    echo "  Update services: docker-compose pull && docker-compose up -d"
}

# Main deployment function
main() {
    print_status "Starting Mathemator deployment..."
    
    check_docker
    check_env
    create_directories
    deploy_services
    wait_for_services
    show_status
}

# Run main function
main "$@"

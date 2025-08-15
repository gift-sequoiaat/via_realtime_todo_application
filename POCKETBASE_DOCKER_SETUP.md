# PocketBase Docker Compose Setup

This guide explains how to run PocketBase using Docker Compose.

## Quick Start

1. **Create environment file:**
   ```bash
   cp .env.example .env
   # Edit .env with your desired configuration
   ```

2. **Start the services:**
   ```bash
   docker-compose up -d
   ```

3. **Access PocketBase:**
   - Admin UI: http://localhost:8080/_/
   - API: http://localhost:8080/api/

## Configuration

### Environment Variables

Create a `.env` file with the following variables:

```env
# PocketBase Admin Configuration
POCKETBASE_ADMIN_EMAIL=admin@example.com
POCKETBASE_ADMIN_PASSWORD=your_secure_password_here

# Optional: Custom PocketBase configuration
# POCKETBASE_SERVE_HTTP=0.0.0.0:8080
# POCKETBASE_SERVE_HTTPS=0.0.0.0:443
# POCKETBASE_SERVE_HTTPS_CERT=/pb/pb_data/cert.pem
# POCKETBASE_SERVE_HTTPS_KEY=/pb/pb_data/key.pem

# Optional: Database configuration (if using external database)
# POCKETBASE_DB_TYPE=postgres
# POCKETBASE_DB_DSN=postgres://username:password@host:port/database
```

### Volumes

The compose file includes:
- `pocketbase_data`: Persistent storage for PocketBase data
- Optional mounts for migrations and hooks (commented out)

### Networks

- `pocketbase-network`: Isolated network for the services

## Useful Commands

```bash
# Start services
docker-compose up -d

# View logs
docker-compose logs -f pocketbase

# Stop services
docker-compose down

# Stop and remove volumes
docker-compose down -v

# Rebuild the image
docker-compose build --no-cache

# Access container shell
docker-compose exec pocketbase sh
```

## Production Considerations

1. **Security:**
   - Change default admin credentials
   - Use strong passwords
   - Consider using HTTPS in production

2. **Backup:**
   - The `pocketbase_data` volume contains all your data
   - Regular backups are recommended

3. **Reverse Proxy:**
   - Uncomment the nginx service for production
   - Configure SSL certificates
   - Set up proper domain routing

4. **Monitoring:**
   - Add health checks
   - Set up logging aggregation
   - Monitor resource usage

## Troubleshooting

### Port already in use
```bash
# Check what's using port 8080
lsof -i :8080

# Or change the port in docker-compose.yml
ports:
  - "8081:8080"  # Use port 8081 instead
```

### Permission issues
```bash
# Fix volume permissions
sudo chown -R 1000:1000 ./pb_data
```

### Container won't start
```bash
# Check logs
docker-compose logs pocketbase

# Rebuild without cache
docker-compose build --no-cache pocketbase
```

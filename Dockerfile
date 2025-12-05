# Use Node.js LTS image
FROM node:20-alpine

# Create app directory
WORKDIR /usr/src/app

# Copy package files and install dependencies
COPY package*.json ./

RUN npm install

# Copy the rest of the source code
COPY . .

# Expose the app port (same as your Node server, probably 3000)
EXPOSE 3000

# Default command:
# Run migrations, then start the app
CMD ["sh", "-c", "npx sequelize-cli db:migrate --env docker && node src/index.js"]

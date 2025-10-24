# Use Node 18 LTS Alpine for optimal size and compatibility
FROM node:18-alpine

# Set working directory inside container
WORKDIR /app

# Copy package.json and package-lock.json first (for better caching)
COPY package*.json ./

# Install dependencies
RUN npm ci --only=production

# Copy rest of the project
COPY . .

# Build the application for production
RUN npm run build

# Expose port React dev server runs on
EXPOSE 3000

# Start React development server
CMD ["npm", "start"]

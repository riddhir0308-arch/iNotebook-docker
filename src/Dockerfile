# Use Node 18 LTS
FROM node:20-alpine

# Set working directory inside container
WORKDIR /app

# Copy package.json and package-lock.json first
COPY package*.json ./

# Install dependencies
RUN npm install

# Copy rest of the project
COPY . .

# Expose port React dev server runs on
EXPOSE 3000

# Start React development server
CMD ["npm", "start"]

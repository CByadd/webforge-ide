# Use an official Node.js runtime as the base image
FROM node:latest

# Set the working directory in the container to /app
WORKDIR /app

# Copy package.json and package-lock.json to the container's /app directory
COPY package*.json ./

# Install dependencies
RUN npm install

# Copy the rest of the application code to the container's /app/src directory
COPY src ./src

# Expose port 3000 to allow outside access to our app
EXPOSE 3000

# Define the command to run the application in development mode when the container starts
CMD ["npm", "run", "dev"]

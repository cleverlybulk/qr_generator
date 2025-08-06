# Use official Node.js LTS image
FROM node:18-alpine

# Set working directory
WORKDIR /usr/src/app

# Copy package files and install dependencies
COPY package.json ./
RUN npm install --production

# Copy app source
COPY . .

# Expose the HTTPS port
EXPOSE 4321


# Declare ressources as a volume for persistent storage
VOLUME ["/usr/src/app/ressources"]

# Command to run the app
CMD ["npm", "start"]

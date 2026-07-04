# Use a Node image that comes pre-configured with Playwright browser dependencies
FROM ://microsoft.com

# Set up work directory
WORKDIR /app

# Copy your code into the container
COPY package.json ./
RUN npm install

COPY . .

# Expose the network port for the Express web server
EXPOSE 7860
ENV PORT=7860

# Run the automated script
CMD ["node", "bot.js"]

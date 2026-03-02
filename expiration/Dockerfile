FROM node:18-alpine
LABEL "Author"="Meek"
LABEL "Project"="Tickit"
WORKDIR /app
COPY package*.json ./

RUN npm install --only=production
COPY ./ ./

CMD ["npm", "start"]

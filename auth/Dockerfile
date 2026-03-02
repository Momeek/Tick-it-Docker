FROM node:18-alpine
LABEL "Author"="Meek"
LABEL "Project"="Tickit"
WORKDIR /app
#Copy source code
COPY package*.json ./

RUN npm install 
COPY ./ ./


EXPOSE 3000
CMD ["npm", "start"]


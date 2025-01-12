FROM node:20-alpine

WORKDIR /app

COPY package*.json ./

RUN npx tsc .p

COPY . . 

ENV PORT=8000

EXPOSE $PORT

CMD ["npm", "start"]
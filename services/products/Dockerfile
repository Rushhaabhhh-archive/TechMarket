FROM node:20-alpine

WORKDIR /src

COPY .package*.json ./

RUN npm run build

COPY . . 

ENV PORT=8000

EXPOSE $PORT

CMD ["npm", "start"]
FROM node:20-alpine

WORKDIR /src

COPY .package*.json ./

RUN npm run build

COPY . . 

ENV PORT=4000

EXPOSE $PORT

CMD ["npm", "start"]
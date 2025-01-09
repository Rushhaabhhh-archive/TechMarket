import http from 'http';
import cors from "cors";
import express from "express";
import { ApolloServer } from "@apollo/server";
import { expressMiddleware } from "@apollo/server/express4";
import { ApolloServerPluginDrainHttpServer } from '@apollo/server/plugin/drainHttpServer';

import { userTypeDefs } from "./schema/user.schema";
import { productTypeDefs } from "./schema/product.schema";
import { orderTypeDefs } from "./schema/order.schema";
import  productResolvers  from "./resolvers/product.resolver";
import  orderResolvers  from "./resolvers/order.resolver";
import { ErrorHandler } from "./utils/errorHandler";

async function startApolloServer() {
  const app = express();
  const httpServer = http.createServer(app);

  const server = new ApolloServer({
    typeDefs: [userTypeDefs, productTypeDefs, orderTypeDefs],
    resolvers: [productResolvers, orderResolvers],
    plugins: [
      ApolloServerPluginDrainHttpServer({ httpServer }),
    ],
    formatError: ErrorHandler.formatError,
  });

  await server.start();

  app.use(
    '/graphql',
    cors(),
    express.json(),
    expressMiddleware(server)
  );

  const PORT = process.env.PORT || 4000;
  await new Promise<void>((resolve) => {
    httpServer.listen({ port: PORT }, resolve);
  });
  
  console.log(`🚀 Server ready at http://localhost:${PORT}/graphql`);
}

startApolloServer().catch((error) => {
  ErrorHandler.handleError(error);
});




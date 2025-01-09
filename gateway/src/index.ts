import cors from "cors";
import express from "express";
import bodyParser from "body-parser";
import { ApolloServer } from "@apollo/server";
import { expressMiddleware } from "@apollo/server/express4";

import { userTypeDefs } from "./schema/user.schema";
import { productTypeDefs } from "./schema/product.schema";
import { orderTypeDefs } from "./schema/order.schema";
import  productResolvers  from "./resolvers/product.resolver";


async function startApolloServer() {
  const app = express();

  const server = new ApolloServer({
    typeDefs: [userTypeDefs, productTypeDefs, orderTypeDefs],
    resolvers : [productResolvers],
  });

  await server.start();
  app.use(express.json());

  app.use(
    "/graphql",
    cors(),
    bodyParser.json(), 
    expressMiddleware(server)
  );

  const PORT = 4000;
  app.listen(PORT, () => {
    console.log(`🚀 Server ready at http://localhost:${PORT}/graphql`);
  });
}

startApolloServer();

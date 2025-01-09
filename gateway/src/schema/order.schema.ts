import { gql } from 'apollo-server-express';

export const orderTypeDefs = gql`

    type OrderProduct {
        _id: ID!
        quantity: Int!
    }

    type Order {
        _id: ID!
        userId: ID!
        products: [OrderProduct]
    }

    input OrderProductInput {
        _id: String!
        quantity: Int!
    }

    type Query {
        order(id: ID!): Order
        orders: [Order]
    }

    type Mutation {
        createOrder(input: OrderProductInput!): Order
        updateOrder(id: ID!, quantity: Int!, total: Float!): Order
        deleteOrder(id: ID!): Order
    }
`;


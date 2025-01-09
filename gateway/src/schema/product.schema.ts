import { gql } from 'apollo-server-express';

// GraphQL Type Definitions
export const productTypeDefs = gql`
    type Product {
        _id: ID!
        name: String!
        price: Float!
        quantity: Int!
    }

    input CreateProductInput {
        name: String!
        price: Float!
        quantity: Int!
    }

    type Query {
        product(id: ID!): Product
        products: [Product]
    }

    type Mutation {
        createProduct(input: CreateProductInput!): Product
        updateProduct(id: ID!, name: String!, price: Float!): Product
        deleteProduct(id: ID!): Product
    }
`;


import { gql } from 'apollo-server-express';

export const userTypeDefs = gql`
    type User {
        _id: ID!
        email: String!
        password: String!
    }

    input RegisterUserInput {
        email: String!
        password: String!
    }

    type RegisterUserResult {
        access_token: String!
        user: User!
    }

    type Query {
        user(id: ID!): User
        users: [User]
    }

    type Mutation {
        registerUser(input: RegisterUserInput!): RegisterUserResult
        updateUser(id: ID!, email: String!, password: String!): User
        deleteUser(id: ID!): User
    }
`;

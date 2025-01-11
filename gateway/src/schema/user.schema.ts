import { gql } from 'apollo-server-express';

export const userTypeDefs = gql`
    type User {
        _id: ID!
        username: String!
        password: String!
    }

    input RegisterUserInput {
        username: String!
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
        updateUser(id: ID!, name: String!, email: String!): User
        deleteUser(id: ID!): User
    }
`;

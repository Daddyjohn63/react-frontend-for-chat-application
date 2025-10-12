import { useMutation } from '@apollo/client/react';
import type { User } from '../models/User';
import { gql } from '@apollo/client';

interface CreateUserInput {
  createUserInput: {
    email: string;
    password: string;
  };
}

// Define the GraphQL mutation to create a user. using gql allows us to use graphql syntax and variables.
//CreateUser is the name given to the GraphQL mutation. This is a custom name that you define when writing the GraphQL query or mutation using the gql template literal from the @apollo/client library.
//createUser is the name of the GraphQL mutation that is defined in the backend in the users.resolver.ts file.
//createUserInput is the input type for the GraphQL mutation.
//createUserInput: $createUserInput is the input type for the GraphQL mutation. This is a variable that is passed to the GraphQL mutation.

const CREATE_USER = gql`
  mutation CreateUser($createUserInput: CreateUserInput!) {
    createUser(createUserInput: $createUserInput) {
      _id
      email
    }
  }
`;

const useCreateUser = () => {
  return useMutation<User, CreateUserInput>(CREATE_USER);
};

export { useCreateUser };

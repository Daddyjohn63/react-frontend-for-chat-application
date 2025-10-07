import { useMutation } from '@apollo/client/react';
import type { User } from '../models/User';
import { gql } from '@apollo/client';

interface CreateUserInput {
  createUserInput: {
    email: string;
    password: string;
  };
}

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

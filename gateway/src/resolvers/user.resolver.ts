import UserService from "../services/user.service";
import { ErrorHandler } from '../utils/errorHandler';
import { IUser, IRegisterUserInput, IRegisterUserResult } from '../types';

const userResolvers = {
  Query: {
    user: async (_: unknown, { id }: { id: string }): Promise<IUser | null> => {
      try {
        return await UserService.getById({ id });
      } catch (error) {
        ErrorHandler.handleError(error);
        return null;
      }
    },
    users: async (): Promise<IUser[]> => {
      try {
        return await UserService.getAll();
      } catch (error) {
        ErrorHandler.handleError(error);
        return [];
      }
    },
  },
  Mutation: {
    registerUser: async (_: unknown, { input }: { input: IRegisterUserInput }): Promise<IRegisterUserResult | null> => {
      try {
        return await UserService.register({ input });
      } catch (error) {
        ErrorHandler.handleError(error);
        return null;
      }
    },
    updateUser: async (_: unknown, { id, name, email }: { id: string; name: string; email: string }): Promise<IUser | null> => {
      try {
        return await UserService.update({ id, name, email });
      } catch (error) {
        ErrorHandler.handleError(error);
        return null;
      }
    },
    deleteUser: async (_: unknown, { id }: { id: string }): Promise<IUser | null> => {
      try {
        return await UserService.delete({ id });
      } catch (error) {
        ErrorHandler.handleError(error);
        return null;
      }
    },
  },
};

export default userResolvers;
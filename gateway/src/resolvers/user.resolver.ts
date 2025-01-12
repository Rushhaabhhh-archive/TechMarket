import UserService from "../services/user.service";
import { ErrorHandler } from '../utils/errorHandler';


const userResolvers = {
  Query: {
      user: async (_: unknown, { id }: { id: string }) => {
          try {
              return await UserService.getUserById(id);
          } catch (error) {
              ErrorHandler.handleError(error);
              return null;
          }
      },
      users: async () => {
          try {
              return await UserService.getUsers();
          } catch (error) {
              ErrorHandler.handleError(error);
              return [];
          }
      },
  },
  Mutation: {
      registerUser: async (_: unknown, { input }: { input: any }) => {
          try {
              return await UserService.registerUser(input);
          } catch (error) {
              ErrorHandler.handleError(error);
              return null;
          }
      },
      
      updateUser: async (_: unknown, { id, email, password }: { id: string, email: string, password: string }) => {
          try {
              return await UserService.updateUser(id, email, password);
          } catch (error) {
              ErrorHandler.handleError(error);
              return null;
          }
      },
      deleteUser: async (_: unknown, { id }: { id: string }) => {
          try {
              return await UserService.deleteUser(id);
          } catch (error) {
              ErrorHandler.handleError(error);
              return null;
          }
      },
  },
};

export default userResolvers;
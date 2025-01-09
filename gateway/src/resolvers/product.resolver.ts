import  ProductService  from "../services/product.service";
import { ErrorHandler } from "../utils/errorHandler";
import { IProduct, ICreateProductInput, IUpdateProductInput } from '../types';

const productResolvers = {
  Query: {
    product: async (_: unknown, { id }: { id: string }): Promise<IProduct | null> => {
      try {
        return await ProductService.getById({ id });
      } catch (error) {
        ErrorHandler.handleError(error);
        return null;
      }
    },
    products: async (): Promise<IProduct[]> => {
      try {
        return await ProductService.getAll();
      } catch (error) {
        ErrorHandler.handleError(error);
        return [];
      }
    },
  },
  Mutation: {
    createProduct: async (_: unknown, { input }: { input: ICreateProductInput }): Promise<IProduct | null> => {
      try {
        return await ProductService.create({ input });
      } catch (error) {
        ErrorHandler.handleError(error);
        return null;
      }
    },
    updateProduct: async (_: unknown, args: IUpdateProductInput): Promise<IProduct | null> => {
      try {
        return await ProductService.update(args);
      } catch (error) {
        ErrorHandler.handleError(error);
        return null;
      }
    },
    deleteProduct: async (_: unknown, { id }: { id: string }): Promise<IProduct | null> => {
      try {
        return await ProductService.delete({ id });
      } catch (error) {
        ErrorHandler.handleError(error);
        return null;
      }
    },
  },
};

export default productResolvers;
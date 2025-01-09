import OrderService from "../services/order.service";
import { ErrorHandler } from '../utils/errorHandler';
import { IOrder, ICreateOrderInput } from '../types';

const orderResolvers = {
  Query: {
    order: async (_: unknown, { id }: { id: string }): Promise<IOrder | null> => {
      try {
        return await OrderService.getById({ id });
      } catch (error) {
        ErrorHandler.handleError(error);
        return null;
      }
    },
    orders: async (): Promise<IOrder[]> => {
      try {
        return await OrderService.getAll();
      } catch (error) {
        ErrorHandler.handleError(error);
        return [];
      }
    },
  },
  Mutation: {
    createOrder: async (_: unknown, { input }: { input: ICreateOrderInput }): Promise<IOrder | null> => {
      try {
        return await OrderService.create({ input });
      } catch (error) {
        ErrorHandler.handleError(error);
        return null;
      }
    },
    updateOrder: async (_: unknown, { id, quantity, total }: { id: string; quantity: number; total: number }): Promise<IOrder | null> => {
      try {
        return await OrderService.update({ id, quantity, total });
      } catch (error) {
        ErrorHandler.handleError(error);
        return null;
      }
    },
    deleteOrder: async (_: unknown, { id }: { id: string }): Promise<IOrder | null> => {
      try {
        return await OrderService.delete({ id });
      } catch (error) {
        ErrorHandler.handleError(error);
        return null;
      }
    },
  },
};

export default orderResolvers;
import axios, { AxiosInstance, AxiosError } from "axios";

import { IOrder, ICreateOrderInput } from '../types';
import { KafkaEventBus } from "../../../libs/kafka/eventbus";

class OrderService {
  private client: AxiosInstance;
  private eventBus: KafkaEventBus;

  constructor() {
    this.client = axios.create({
      baseURL: process.env.ORDERS_SERVICE_URL,
      timeout: 5000,
      headers: {
        'Content-Type': 'application/json',
      }
    });

    this.eventBus = new KafkaEventBus({
      clientId: 'order-service',
      brokers: [process.env.KAFKA_BROKER || 'localhost:9092'],
      groupId: 'order-service-group'
    });

    this.client.interceptors.response.use(
      response => response,
      this.handleAxiosError
    );
  }

  private handleAxiosError(error: AxiosError): never {
    if (error.response) {
      throw new Error(`Service error: ${error.response.status} - ${error.response.data}`);
    }
    if (error.request) {
      throw new Error('Order service not responding');
    }
    throw new Error('Error setting up request');
  }

  async getAll(): Promise<IOrder[]> {
    try {
      const { data } = await this.client.get('/');
      return data.result;
    } catch (error) {
      const axiosError = error as AxiosError;
      throw new Error(`Error fetching orders: ${axiosError.message}`);
    }
  }

  async getById({ id }: { id: string }): Promise<IOrder> {
    try {
      const { data } = await this.client.get(`/${id}`);
      return data.result;
    } catch (error) {
      const axiosError = error as AxiosError;
      throw new Error(`Error fetching order: ${axiosError.message}`);
    }
  }

  async create({ input }: { input: ICreateOrderInput }): Promise<IOrder> {
    try {
      const { data } = await this.client.post('/', input);
      
      // Publish order created event
      await this.eventBus.publish('order.created', {
        orderId: data.result.id,
        // userId: input.userId,
        // products: input.products,
        // total: input.total,
        status: 'created',
        timestamp: new Date().toISOString()
      });

      // // Also publish inventory update events for each product
      // for (const product of input.products) {
      //   await this.eventBus.publish('inventory.updated', {
      //     productId: product.id,
      //     quantity: -product.quantity, // negative because it's a reduction
      //     orderId: data.result.id,
      //     timestamp: new Date().toISOString()
      //   });
      // }

      return data.result;
    } catch (error) {
      const axiosError = error as AxiosError;
      throw new Error(`Error creating order: ${axiosError.message}`);
    }
  }

  async update({ id, quantity, total }: { id: string; quantity: number; total: number }): Promise<IOrder> {
    try {
      const { data } = await this.client.put(`/${id}`, { quantity, total });
      await this.eventBus.publish('order.updated', {
        orderId: id,
        quantity,
        total,
        timestamp: new Date().toISOString()
      });
      return data.result;
    } catch (error) {
      const axiosError = error as AxiosError;
      throw new Error(`Error updating order: ${axiosError.message}`);
    }
  }

  async delete({ id }: { id: string }): Promise<IOrder> {
    try {
      const { data } = await this.client.delete(`/${id}`);
      await this.eventBus.publish('order.deleted', {
        orderId: id,
        timestamp: new Date().toISOString()
      });
      return data.result;
    } catch (error) {
      const axiosError = error as AxiosError;
      throw new Error(`Error deleting order: ${axiosError.message}`);
    }
  }
}
  
export default new OrderService();
import axios, { AxiosInstance, AxiosError } from "axios";
import { IOrder, ICreateOrderInput } from '../types';

class OrderService {
  private client: AxiosInstance;

  constructor() {
    this.client = axios.create({
      baseURL: process.env.ORDERS_SERVICE_URL,
      timeout: 5000,
      headers: {
        'Content-Type': 'application/json',
      }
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
      return data.result;
    } catch (error) {
      const axiosError = error as AxiosError;
      throw new Error(`Error creating order: ${axiosError.message}`);
    }
  }

  async update({ id, quantity, total }: { id: string; quantity: number; total: number }): Promise<IOrder> {
    try {
      const { data } = await this.client.put(`/${id}`, { quantity, total });
      return data.result;
    } catch (error) {
      const axiosError = error as AxiosError;
      throw new Error(`Error updating order: ${axiosError.message}`);
    }
  }

  async delete({ id }: { id: string }): Promise<IOrder> {
    try {
      const { data } = await this.client.delete(`/${id}`);
      return data.result;
    } catch (error) {
      const axiosError = error as AxiosError;
      throw new Error(`Error deleting order: ${axiosError.message}`);
    }
  }
}

export default new OrderService();
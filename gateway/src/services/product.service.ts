import axios, { AxiosInstance, AxiosError } from "axios";

import { KafkaEventBus } from "../../../libs/kafka/eventbus";
import { IProduct, ICreateProductInput, IUpdateProductInput } from '../types';

class ProductService {
  private client: AxiosInstance;
  private eventBus: KafkaEventBus;

  constructor() {
    this.client = axios.create({
      baseURL: process.env.PRODUCTS_SERVICE_URL,
      timeout: 5000,
      headers: {
        'Content-Type': 'application/json',
      }
    });

    this.eventBus = new KafkaEventBus({
      clientId: 'product-service',
      brokers: [process.env.KAFKA_BROKER || 'localhost:9092'],
      groupId: 'product-service-group'
    });

    // Add response interceptor for error handling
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
      throw new Error('Service not responding');
    }
    throw new Error('Error setting up request');
  }

  async getAll(): Promise<IProduct[]> {
    const { data } = await this.client.get('/');
    return data.result;
  }

  async getById({ id }: { id: string }): Promise<IProduct> {
    const { data } = await this.client.get(`/${id}`);
    return data.result;
  }

  async create({ input }: { input: ICreateProductInput }): Promise<IProduct> {
    const { data } = await this.client.post('/', input);
    await this.eventBus.publish('product.created', {
      productId: data.result.id,
      name: input.name,
      price: input.price,
      timestamp: new Date().toISOString()
    });
    return data.result;
  }

  async update({ id, name, price }: IUpdateProductInput): Promise<IProduct> {
    const { data } = await this.client.put(`/${id}`, { name, price });
    await this.eventBus.publish('product.updated', {
      productId: id,
      name,
      price,
      timestamp: new Date().toISOString()
    });
    return data.result;
  }

  async delete({ id }: { id: string }): Promise<IProduct> {
    const { data } = await this.client.delete(`/${id}`);
    await this.eventBus.publish('product.deleted', {
      productId: id,
      timestamp: new Date().toISOString()
    });
    return data.result;
  }
}

export default new ProductService();
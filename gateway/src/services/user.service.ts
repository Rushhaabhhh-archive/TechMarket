import axios, { AxiosInstance, AxiosError } from "axios";

import { KafkaEventBus } from "../../../libs/kafka/eventbus";
import { IUser, IRegisterUserInput, IRegisterUserResult } from '../types';

class UserService {
  private client: AxiosInstance;
  private eventBus: KafkaEventBus;

  constructor() {
    this.client = axios.create({
      baseURL: process.env.USERS_SERVICE_URL,
      timeout: 5000,
      headers: {
        'Content-Type': 'application/json',
      }
    });
  
  this.eventBus = new KafkaEventBus({
      clientId: 'user-service',
      brokers: [process.env.KAFKA_BROKER || 'localhost:9092'],
      groupId: 'user-service-group'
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
      throw new Error('User service not responding');
    }
    throw new Error('Error setting up request');
  }

  async getAll(): Promise<IUser[]> {
    try {
      const { data } = await this.client.get('/users');
      return data.result;
    } catch (error) {
      const axiosError = error as AxiosError;
      throw new Error(`Error fetching users: ${axiosError.message}`);
    }
  }

  async getById({ id }: { id: string }): Promise<IUser> {
    try {
      const { data } = await this.client.get(`/users/${id}`);
      return data.result;
    } catch (error) {
      const axiosError = error as AxiosError;
      throw new Error(`Error fetching user: ${axiosError.message}`);
    }
  }

  async register({ input }: { input: IRegisterUserInput }): Promise<IRegisterUserResult> {
    try {
      const { data } = await this.client.post('/auth/register', input);
      await this.eventBus.publish('user.registered', {
        userId: data.result.id,
        username: input.username,
        password: input.password,
        timestamp: new Date().toISOString()
      });
      return data.result;
    } catch (error) {
      const axiosError = error as AxiosError;
      throw new Error(`Error registering user: ${axiosError.message}`);
    }
  }

  async update({ id, username, password }: { id: string; username: string; password: string }): Promise<IUser> {
    try {
      const { data } = await this.client.put(`/users/${id}`, { username, password });
      await this.eventBus.publish('user.updated', {
        userId: id,
        username,
        password,
        timestamp: new Date().toISOString()
      });
      return data.result;
    } catch (error) {
      const axiosError = error as AxiosError;
      throw new Error(`Error updating user: ${axiosError.message}`);
    }
  }

  async delete({ id }: { id: string }): Promise<IUser> {
    try {
      const { data } = await this.client.delete(`/users/${id}`);
      await this.eventBus.publish('user.deleted', {
        userId: id,
        timestamp: new Date().toISOString()
      });
      return data.result;
    } catch (error) {
      const axiosError = error as AxiosError;
      throw new Error(`Error deleting user: ${axiosError.message}`);
    }
  }
}

export default new UserService();
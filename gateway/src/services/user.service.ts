import axios, { AxiosInstance, AxiosError } from "axios";
import { IUser, IRegisterUserInput, IRegisterUserResult } from '../types';

class UserService {
  private client: AxiosInstance;

  constructor() {
    this.client = axios.create({
      baseURL: process.env.USERS_SERVICE_URL,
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
      return data.result;
    } catch (error) {
      const axiosError = error as AxiosError;
      throw new Error(`Error registering user: ${axiosError.message}`);
    }
  }

  async update({ id, name, email }: { id: string; name: string; email: string }): Promise<IUser> {
    try {
      const { data } = await this.client.put(`/users/${id}`, { name, email });
      return data.result;
    } catch (error) {
      const axiosError = error as AxiosError;
      throw new Error(`Error updating user: ${axiosError.message}`);
    }
  }

  async delete({ id }: { id: string }): Promise<IUser> {
    try {
      const { data } = await this.client.delete(`/users/${id}`);
      return data.result;
    } catch (error) {
      const axiosError = error as AxiosError;
      throw new Error(`Error deleting user: ${axiosError.message}`);    }
  }
}

export default new UserService();
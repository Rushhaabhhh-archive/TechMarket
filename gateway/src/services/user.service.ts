import axios, { AxiosInstance } from "axios";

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
}

async getUsers(): Promise<IUser[]> {
    const { data } = await this.client.get('/users');
    return data.result;
}

async getUserById(id: string): Promise<IUser> {
    const { data } = await this.client.get(`/users/${id}`);
    return data.result;
}

async registerUser(input: IRegisterUserInput): Promise<IRegisterUserResult> {
    const { data } = await this.client.post('/auth/register', input);
    return data.result;
}

async updateUser(id: string, email: string, password: string): Promise<IUser> {
    const { data } = await this.client.put(`/users/${id}`, { email, password });
    return data.result;
}

async deleteUser(id: string): Promise<IUser> {
    const { data } = await this.client.delete(`/users/${id}`);
    return data.result;

}
}

export default new UserService();
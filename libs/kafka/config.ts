
import dotenv from 'dotenv';
dotenv.config();
import { KafkaConfig } from './interfaces';


const defaultConfig: KafkaConfig = {
    clientId: process.env.KAFKA_CLIENT_ID || 'default-client',
    brokers: (process.env.KAFKA_BROKERS || 'localhost:9092').split(','),
    groupId: process.env.KAFKA_GROUP_ID || 'default-group',
    maxRetries: 3,
    retryInterval: 1000,
    connectionTimeout: 5000
};

export default defaultConfig;

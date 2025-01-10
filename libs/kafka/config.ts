
import dotenv from 'dotenv';
dotenv.config();


export interface KafkaConfig {
    clientId: string;
    brokers: string[];
    groupId: string;
}

export const defaultConfig: KafkaConfig = {
    clientId: process.env.KAFKA_CLIENT_ID || 'default-client',
    brokers: (process.env.KAFKA_BROKERS || 'localhost:9092').split(','),
    groupId: process.env.KAFKA_GROUP_ID || 'default-group',
};

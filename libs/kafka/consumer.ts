import { Consumer, Kafka } from 'kafkajs';
import { KafkaConfig } from './config';
import { IConsumer } from './interfaces';

export class KafkaConsumer implements IConsumer {
    private consumer: Consumer;

    constructor(config: KafkaConfig) {
        const kafka = new Kafka({
        clientId: config.clientId,
        brokers: config.brokers
        });
        this.consumer = kafka.consumer({ groupId: config.groupId });
    }

    async connect(): Promise<void> {
        await this.consumer.connect();
    }

    async subscribe(topic: string, callback: (message: any) => Promise<void>): Promise<void> {
        await this.consumer.subscribe({ topic, fromBeginning: true });

        await this.consumer.run({
        eachMessage: async ({ message }) => {
            try {
            const parsedMessage = JSON.parse(message.value?.toString() || '');
            await callback(parsedMessage);
            } catch (error) {
            console.error('Error processing message:', error);
            }
        }
        });
    }

    async disconnect(): Promise<void> {
        await this.consumer.disconnect();
    }
}
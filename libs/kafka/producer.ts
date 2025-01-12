import { Producer, Kafka } from 'kafkajs';

import { KafkaConfig } from './interfaces';
import { IProducer } from './interfaces';

export class KafkaProducer implements IProducer {
    private producer: Producer;

    constructor(config: KafkaConfig) {
        const kafka = new Kafka({
        clientId: config.clientId,
        brokers: config.brokers
        });
        this.producer = kafka.producer();
    }

    async connect(): Promise<void> {
        await this.producer.connect();
    }

    async send(topic: string, message: any): Promise<void> {
        await this.producer.send({
        topic,
        messages: [
            { 
            value: JSON.stringify(message),
            timestamp: Date.now().toString()
            }
        ]
        });
    }

    async disconnect(): Promise<void> {
        await this.producer.disconnect();
    }
}
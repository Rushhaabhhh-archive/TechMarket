import { IEventBus } from './interfaces';
import { KafkaProducer } from './producer';
import { KafkaConsumer } from './consumer';
import { KafkaConfig, defaultConfig } from './config';

export class KafkaEventBus implements IEventBus {
    private producer: KafkaProducer;
    private consumer: KafkaConsumer;

    constructor(config: Partial<KafkaConfig> = {}) {
        const fullConfig = { ...defaultConfig, ...config };
        this.producer = new KafkaProducer(fullConfig);
        this.consumer = new KafkaConsumer(fullConfig);
    }

    async publish<T>(topic: string, message: T): Promise<void> {
        await this.producer.connect();
        await this.producer.send(topic, message);
    }

    async subscribe<T>(topic: string, callback: (message: T) => Promise<void>): Promise<void> {
        await this.consumer.connect();
        await this.consumer.subscribe(topic, callback);
    }

    async disconnect(): Promise<void> {
        await Promise.all([
        this.producer.disconnect(),
        this.consumer.disconnect()
        ]);
    }
}
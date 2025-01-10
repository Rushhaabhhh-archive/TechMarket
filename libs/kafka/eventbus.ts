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

    async publish<T>(topic: string, message: T, retries: number = 3): Promise<void> {
        let attempt = 0;
        while (attempt < retries) {
            try {
                await this.producer.send(topic, message);
                return;
            } catch (error) {
                attempt++;
                console.error(`Publish attempt ${attempt} failed:`, error);
                if (attempt >= retries) throw error;
                await new Promise(res => setTimeout(res, 1000 * attempt)); // Exponential backoff
            }
        }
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
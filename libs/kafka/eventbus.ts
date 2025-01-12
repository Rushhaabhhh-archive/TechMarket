import { IEventBus, KafkaConfig } from './interfaces';
import { KafkaProducer } from './producer';
import { KafkaConsumer } from './consumer';
import defaultConfig  from './config';

export class KafkaEventBus implements IEventBus {
    private producer: KafkaProducer;
    private consumer: KafkaConsumer;

    constructor(config: Partial<KafkaConfig> = {}) {
        const fullConfig = { ...defaultConfig, ...config };
        this.producer = new KafkaProducer(fullConfig);
        this.consumer = new KafkaConsumer(fullConfig);
    }

    async publish<T>(topic: string, message: T, retries: number = 3): Promise<void> {
        let lastError: Error | null = null;
        
        for (let attempt = 1; attempt <= retries; attempt++) {
            try {
                await this.producer.send(topic, message);
                return;
            } catch (error) {
                lastError = error as Error;
                console.error(`Publish attempt ${attempt}/${retries} failed:`, error);
                
                if (attempt < retries) {
                    const delay = Math.min(1000 * Math.pow(2, attempt - 1), 10000); // Exponential backoff with max 10s
                    await new Promise(resolve => setTimeout(resolve, delay));
                }
            }
        }

        throw lastError;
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
export interface IEventBus {
    publish<T>(topic: string, message: T): Promise<void>;
    subscribe<T>(topic: string, callback: (message: T) => Promise<void>): Promise<void>;
    disconnect(): Promise<void>;
}
  
export interface IProducer {
    connect(): Promise<void>;
    send(topic: string, message: any): Promise<void>;
    disconnect(): Promise<void>;
}
  
export interface IConsumer {
    connect(): Promise<void>;
    subscribe(topic: string, callback: (message: any) => Promise<void>): Promise<void>;
    disconnect(): Promise<void>;
}

export interface KafkaMessage<T> {
    topic: string;
    partition: number;
    message: T;
    timestamp: string;
}

export interface KafkaConfig {
    clientId: string;
    brokers: string[];
    groupId: string;
    maxRetries: number;
    retryInterval: number;
    connectionTimeout: number;
    authMechanism?: 'plain' | 'scram-sha-256' | 'scram-sha-512';
    username?: string;
    password?: string;
}
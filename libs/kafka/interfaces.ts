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
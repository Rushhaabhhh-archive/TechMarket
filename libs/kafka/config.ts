export interface KafkaConfig {
    clientId: string;
    brokers: string[];
    groupId: string;
}
  
export const defaultConfig: KafkaConfig = {
    clientId: 'default-client',
    brokers: ['localhost:9092'],
    groupId: 'default-group'
};
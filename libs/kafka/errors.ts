export class KafkaConnectionError extends Error {
    constructor(message: string) {
        super(message);
        this.name = 'KafkaConnectionError';
    }
}

export class KafkaPublishError extends Error {
    constructor(message: string) {
        super(message);
        this.name = 'KafkaPublishError';
    }
}

export class KafkaSubscriptionError extends Error {
    constructor(message: string) {
        super(message);
        this.name = 'KafkaSubscriptionError';
    }
}
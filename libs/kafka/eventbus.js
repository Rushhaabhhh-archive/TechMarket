"use strict";
var __awaiter = (this && this.__awaiter) || function (thisArg, _arguments, P, generator) {
    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.KafkaEventBus = void 0;
const producer_1 = require("./producer");
const consumer_1 = require("./consumer");
const config_1 = require("./config");
class KafkaEventBus {
    constructor(config = {}) {
        const fullConfig = Object.assign(Object.assign({}, config_1.defaultConfig), config);
        this.producer = new producer_1.KafkaProducer(fullConfig);
        this.consumer = new consumer_1.KafkaConsumer(fullConfig);
    }
    publish(topic, message, retries = 3) {
        return __awaiter(this, void 0, void 0, function* () {
            let attempt = 0;
            while (attempt < retries) {
                try {
                    yield this.producer.send(topic, message);
                    return;
                }
                catch (error) {
                    attempt++;
                    console.error(`Publish attempt ${attempt} failed:`, error);
                    if (attempt >= retries)
                        throw error;
                    yield new Promise(res => setTimeout(res, 1000 * attempt)); // Exponential backoff
                }
            }
        });
    }
    subscribe(topic, callback) {
        return __awaiter(this, void 0, void 0, function* () {
            yield this.consumer.connect();
            yield this.consumer.subscribe(topic, callback);
        });
    }
    disconnect() {
        return __awaiter(this, void 0, void 0, function* () {
            yield Promise.all([
                this.producer.disconnect(),
                this.consumer.disconnect()
            ]);
        });
    }
}
exports.KafkaEventBus = KafkaEventBus;

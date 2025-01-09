import { GraphQLError, GraphQLFormattedError } from 'graphql';

export class ErrorHandler {
    static handleError(error: unknown): void {
        if (error instanceof Error) {
            console.error('Error:', {
            message: error.message,
            stack: error.stack,
            timestamp: new Date().toISOString(),
            });
        } 
        else console.error('Unknown error:', error);   
    }
  
    static formatError(formattedError: GraphQLFormattedError, error: unknown) {
        const graphQLError = error as GraphQLError;
    
        return {
            ...formattedError,
            message: graphQLError.message,
            path: graphQLError.path,
            extensions: {
                ...graphQLError.extensions,
                timestamp: new Date().toISOString(),
            },
        };
    }
}


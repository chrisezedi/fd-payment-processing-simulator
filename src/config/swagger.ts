import swaggerJsdoc from 'swagger-jsdoc';

const options: swaggerJsdoc.Options = {
    definition: {
        openapi: '3.0.0',
        info: {
            title: 'Payment Processing API',
            version: '1.0.0',
            description: 'A Node.js microservice that simulates payment processing with RESTful API endpoints for creating, retrieving, and updating payment statuses.',
            contact: {
                name: 'Ekene Chris Ezedi',
            },
        },
        servers: [
            {
                url: `http://localhost:${process.env.PORT || 3000}`,
                description: 'Development server',
            },
        ],
        components: {
            schemas: {
                Payment: {
                    type: 'object',
                    properties: {
                        id: {
                            type: 'string',
                            format: 'uuid',
                            description: 'Unique payment identifier',
                        },
                        userId: {
                            type: 'string',
                            description: 'User identifier',
                        },
                        amount: {
                            type: 'number',
                            format: 'float',
                            description: 'Payment amount',
                        },
                        narration: {
                            type: 'string',
                            maxLength: 100,
                            description: 'Payment description',
                        },
                        status: {
                            type: 'string',
                            enum: ['pending', 'processing', 'completed', 'failed'],
                            description: 'Payment status',
                        },
                        createdAt: {
                            type: 'string',
                            format: 'date-time',
                            description: 'Payment creation timestamp',
                        },
                        updatedAt: {
                            type: 'string',
                            format: 'date-time',
                            description: 'Payment last update timestamp',
                        },
                    },
                },
                CreatePaymentRequest: {
                    type: 'object',
                    required: ['userId', 'amount', 'narration'],
                    properties: {
                        userId: {
                            type: 'string',
                            description: 'User identifier',
                            example: 'user123',
                        },
                        amount: {
                            type: 'number',
                            format: 'float',
                            description: 'Payment amount (must be positive)',
                            example: 100.50,
                        },
                        narration: {
                            type: 'string',
                            maxLength: 100,
                            description: 'Payment description',
                            example: 'Payment for order #123',
                        },
                    },
                },
                UpdatePaymentStatusRequest: {
                    type: 'object',
                    required: ['status'],
                    properties: {
                        status: {
                            type: 'string',
                            enum: ['pending', 'processing', 'completed', 'failed'],
                            description: 'New payment status',
                            example: 'processing',
                        },
                    },
                },
                ErrorResponse: {
                    type: 'object',
                    properties: {
                        success: {
                            type: 'boolean',
                            example: false,
                        },
                        message: {
                            type: 'string',
                            example: 'Error message',
                        },
                        errors: {
                            type: 'array',
                            items: {
                                type: 'string',
                            },
                        },
                    },
                },
            },
        },
    },
    apis: ['./src/routes/*.ts'],
};

const swaggerSpec = swaggerJsdoc(options);

export default swaggerSpec;

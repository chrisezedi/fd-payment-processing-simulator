import request from 'supertest';
import express from 'express';
import paymentsRouter from '../src/routes/payments';

const app = express();
app.use(express.json());
app.use('/api/v1/payments', paymentsRouter);

describe('Payment API', () => {
    describe('POST /api/v1/payments', () => {
        it('should create a payment with valid data', async () => {
            const response = await request(app)
                .post('/api/v1/payments')
                .send({
                    amount: 100.50,
                    userId: 'user123',
                    narration: 'Payment for order #123'
                })
                .expect(201);

            expect(response.body).toHaveProperty('id');
            expect(response.body).toHaveProperty('status', 'pending');
        });

        it('should reject payment with missing required fields', async () => {
            const response = await request(app)
                .post('/api/v1/payments')
                .send({
                    amount: 100
                })
                .expect(400);

            expect(response.body.success).toBe(false);
            expect(response.body.message).toBe('Validation failed');
        });

        it('should reject payment with negative amount', async () => {
            const response = await request(app)
                .post('/api/v1/payments')
                .send({
                    amount: -50,
                    userId: 'user123',
                    narration: 'Test payment'
                })
                .expect(400);

            expect(response.body.success).toBe(false);
        });

        it('should reject payment with narration too long', async () => {
            const response = await request(app)
                .post('/api/v1/payments')
                .send({
                    amount: 100,
                    userId: 'user123',
                    narration: 'a'.repeat(101)
                })
                .expect(400);

            expect(response.body.success).toBe(false);
        });
    });

    describe('GET /api/v1/payments/:id', () => {
        it('should return payment with valid ID', async () => {
            const createResponse = await request(app)
                .post('/api/v1/payments')
                .send({
                    amount: 200,
                    userId: 'user456',
                    narration: 'Test payment'
                });

            const paymentId = createResponse.body.id;

            const response = await request(app)
                .get(`/api/v1/payments/${paymentId}`)
                .expect(200);

            expect(response.body).toHaveProperty('id', paymentId);
            expect(response.body).toHaveProperty('amount', 200);
            expect(response.body).toHaveProperty('userId', 'user456');
        });

        it('should return 404 for non-existent payment', async () => {
            const response = await request(app)
                .get('/api/v1/payments/non-existent-id')
                .expect(404);

            expect(response.body.success).toBe(false);
            expect(response.body.message).toBe('Payment not found');
        });
    });

    describe('PATCH /api/v1/payments/:id', () => {
        it('should update status with valid transition', async () => {
            const createResponse = await request(app)
                .post('/api/v1/payments')
                .send({
                    amount: 150,
                    userId: 'user789',
                    narration: 'Test payment'
                });

            const paymentId = createResponse.body.id;

            const response = await request(app)
                .patch(`/api/v1/payments/${paymentId}`)
                .send({ status: 'processing' })
                .expect(200);

            expect(response.body.status).toBe('processing');
        });

        it('should reject invalid status transition', async () => {
            const createResponse = await request(app)
                .post('/api/v1/payments')
                .send({
                    amount: 150,
                    userId: 'user789',
                    narration: 'Test payment'
                });

            const paymentId = createResponse.body.id;

            const response = await request(app)
                .patch(`/api/v1/payments/${paymentId}`)
                .send({ status: 'completed' })
                .expect(400);

            expect(response.body.success).toBe(false);
            expect(response.body.message).toContain('Cannot transition');
        });
    });
});

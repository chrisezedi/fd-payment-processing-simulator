import { Payment, PaymentStatus } from '@interfaces/payments';
import { NextFunction, Request, Response } from 'express';
import { randomUUID } from 'crypto';
import logger from '@utils/logger';

const payments: Payment[] = [];

export const createPayment = async (req: Request, res: Response, next: NextFunction) => {
    try {
        const now = new Date();
        const payment: Payment = {
            id: randomUUID(),
            status: PaymentStatus.pending,
            createdAt: now,
            updatedAt: now,
            ...req.body
        }

        payments.push(payment);
        logger.info('Payment created', { paymentId: payment.id, userId: payment.userId, amount: payment.amount });

        processPayment(payment);

        return res.status(201).json({ id: payment.id, status: payment.status })
    } catch (error) {
        next(error);
    }
}

export const getPaymentById = async (req: Request, res: Response, next: NextFunction) => {
    try {
        const paymentId = req.params.id;
        logger.info('Fetching payment', { paymentId });
        const payment = findPaymentById(paymentId);

        if (!payment) {
            logger.warn('Payment not found', { paymentId });
            return res.status(404).json({
                success: false,
                message: "Payment not found"
            });
        }

        return res.status(200).json(payment);
    } catch (error) {
        next(error);
    }
}

export const updatePaymentStatus = async (req: Request, res: Response, next: NextFunction) => {
    try {
        const paymentId = req.params.id;
        const { status } = req.body;
        const payment = findPaymentById(paymentId);

        if (!payment) {
            logger.warn('Payment not found for update', { paymentId });
            return res.status(404).json({
                success: false,
                message: "Payment not found"
            });
        }

        const validTransitions: Record<PaymentStatus, PaymentStatus[]> = {
            [PaymentStatus.pending]: [PaymentStatus.processing],
            [PaymentStatus.processing]: [PaymentStatus.completed, PaymentStatus.failed],
            [PaymentStatus.completed]: [],
            [PaymentStatus.failed]: []
        };

        if (!validTransitions[payment.status].includes(status)) {
            logger.warn('Invalid status transition', { paymentId, from: payment.status, to: status });
            return res.status(400).json({
                success: false,
                message: `Cannot transition from ${payment.status} to ${status}`
            });
        }

        const oldStatus = payment.status;
        payment.status = status;
        payment.updatedAt = new Date();
        logger.info('Payment status updated', { paymentId, from: oldStatus, to: status });

        return res.status(200).json(payment);
    } catch (error) {
        next(error);
    }
}

const processPayment = async (payment: Payment) => {
    logger.info('Starting payment processing', { paymentId: payment.id });

    await new Promise(resolve => setTimeout(resolve, 3000));

    const success = Math.random() > 0.3;
    payment.status = success ? PaymentStatus.completed : PaymentStatus.failed;
    payment.updatedAt = new Date();

    logger.info('Payment processing completed', { paymentId: payment.id, status: payment.status });
}

const findPaymentById = (paymentId: string): Payment | undefined => {
    return payments.find(payment => payment.id === paymentId)
}


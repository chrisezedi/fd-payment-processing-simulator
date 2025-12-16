export enum PaymentStatus {
    pending = "pending",
    processing = "processing",
    completed = "completed",
    failed = "failed"
}

export interface Payment {
    id: string;
    userId: string;
    amount: number;
    narration: string;
    status: PaymentStatus;
    createdAt: Date;
    updatedAt: Date;
}
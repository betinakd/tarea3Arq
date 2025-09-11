import { OrderItem } from "./OrderItem";

export interface Order {
id: string;
customerId: string;
items: OrderItem[];
subtotal?: number;
discounts?: number[];
taxes?: number;
shipping?: number;
total?: number;
status: 'pending' | 'processing' | 'completed' | 'rejected';
metadata?: Record<string, any>;
createdAt: Date;
}
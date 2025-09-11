import { Order } from "../../models/Order";

export interface FilterResult {
    success: boolean;
    order: Order;
    errors: string[];
    warnings: string[];
}
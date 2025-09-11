import { Order } from "../../models/Order";
import { FilterResult } from "./FilterResult";
import { ProcessingContext } from "../../utils/ProcessingContext";

export interface OrderFilter {
    name: string;
    process(order: Order, context: ProcessingContext): Promise<FilterResult>;
}

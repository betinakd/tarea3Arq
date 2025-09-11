import { Order } from "../../models/Order";
import { ProcessingContext } from "../../utils/ProcessingContext";
import { OrderFilter } from "./OrderFilter";
import { FilterResult } from "./FilterResult";

export class ProductValidationFilter implements OrderFilter {
  name = "ProductValidationFilter";

  async process(order: Order, context: ProcessingContext): Promise<FilterResult> {
    const errors: string[] = [];

    for (const item of order.items) {
      if (!item.productId) {
        errors.push("Product ID faltante en item");
      } else if (item.quantity <= 0) {
        errors.push(`Cantidad inválida para producto ${item.productId}: ${item.quantity}`);
      }
    }

    return {
      success: errors.length === 0,
      order,
      errors,
      warnings: []
    };
  }
}
import { Order } from "../../models/Order";
import { ProcessingContext } from "../../utils/ProcessingContext";
import { OrderFilter } from "./OrderFilter";
import { FilterResult } from "./FilterResult";

export class TaxCalculationFilter implements OrderFilter {
  name = "TaxCalculationFilter";

  async process(order: Order, context: ProcessingContext): Promise<FilterResult> {
    let taxes = 0;

    for (const item of order.items) {
      const rate = order.taxes ?? 0;
      taxes += (item.totalPrice || 0) * rate;
    }

    const updatedOrder = { ...order, taxes, total: (order.total || 0) + taxes };

    return {
      success: true,
      order: updatedOrder,
      errors: [],
      warnings: [`Impuestos calculados: ${taxes.toFixed(2)}`]
    };
  }
}
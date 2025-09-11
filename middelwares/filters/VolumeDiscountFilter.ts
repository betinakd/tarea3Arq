import { Order } from "../../models/Order";
import { ProcessingContext } from "../../utils/ProcessingContext";
import { OrderFilter } from "./OrderFilter";
import { FilterResult } from "./FilterResult";

export class VolumeDiscountFilter implements OrderFilter {
  name = "VolumeDiscountFilter";

  async process(order: Order, context: ProcessingContext): Promise<FilterResult> {
    const totalItems = order.items.reduce((sum, item) => sum + item.quantity, 0);
    const subtotal = order.subtotal || 0;
    let discount = 0;

    if (totalItems > 50) discount = 0.10;
    else if (totalItems > 10) discount = 0.05;

    if (subtotal > 5000) discount = Math.max(discount, 0.10);
    else if (subtotal > 1000) discount = Math.max(discount, 0.05);

    const discountAmount = subtotal * discount;
    const updatedOrder = { ...order, discounts: [...(order.discounts || []), discountAmount], total: (order.total || subtotal) - discountAmount };

    return {
      success: true,
      order: updatedOrder,
      errors: [],
      warnings: [`Descuento por volumen: ${discount * 100}%`]
    };
  }
}
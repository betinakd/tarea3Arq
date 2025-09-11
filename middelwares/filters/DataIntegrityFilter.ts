import { Order } from "../../models/Order";
import { ProcessingContext } from "../../utils/ProcessingContext";
import { OrderFilter } from "./OrderFilter";
import { FilterResult } from "./FilterResult";

export class DataIntegrityFilter implements OrderFilter {
  name = "DataIntegrityFilter";

  async process(order: Order, context: ProcessingContext): Promise<FilterResult> {
    const errors: string[] = [];

    if (!order.id) errors.push("ID de orden faltante");
    if (!order.customerId) errors.push("Customer ID faltante");
    if (!order.items || order.items.length === 0) errors.push("Items faltantes");
    if (!order.status) errors.push("Status faltante");
    if (!order.createdAt) errors.push("Fecha de creación faltante");

    if (order.createdAt && isNaN(new Date(order.createdAt).getTime())) {
      errors.push("Fecha de creación inválida");
    }

    if (order.subtotal !== undefined && order.subtotal < 0) errors.push("Subtotal negativo");
    if (order.taxes !== undefined && order.taxes < 0) errors.push("Impuestos negativos");
    if (order.shipping !== undefined && order.shipping < 0) errors.push("Envío negativo");
    if (order.total !== undefined && order.total < 0) errors.push("Total negativo");

    for (const item of order.items || []) {
      if (!item.productId) errors.push("Product ID faltante en item");
      if (item.quantity === undefined || item.quantity <= 0) errors.push("Cantidad inválida en item");
      if (item.unitPrice !== undefined && item.unitPrice < 0) errors.push("Precio unitario negativo en item");
      if (item.totalPrice !== undefined && item.totalPrice < 0) errors.push("Precio total negativo en item");
    }

    return {
      success: errors.length === 0,
      order,
      errors,
      warnings: []
    };
  }
}
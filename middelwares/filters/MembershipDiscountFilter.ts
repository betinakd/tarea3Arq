import { Order } from "../../models/Order";
import { ProcessingContext } from "../../utils/ProcessingContext";
import { OrderFilter } from "./OrderFilter";
import { FilterResult } from "./FilterResult";
import { CustomerService } from "../../services/customerService";

export class MembershipDiscountFilter implements OrderFilter {
  name = "MembershipDiscountFilter";

  async process(order: Order, context: ProcessingContext): Promise<FilterResult> {
    const customerService = new CustomerService();
    const customer = await customerService.getCustomer(order.customerId);
    if (!customer) {
      return {
        success: false,
        order,
        errors: ["Cliente no encontrado para descuento"],
        warnings: []
      };
    }

    const discountRates = { bronze: 0.05, silver: 0.10, gold: 0.15, platinum: 0.20 };
    const rate = discountRates[customer.membership] || 0;
    const discount = (order.subtotal || 0) * rate;
    const updatedOrder = { ...order, discounts: [discount], total: (order.subtotal || 0) - discount };

    return {
      success: true,
      order: updatedOrder,
      errors: [],
      warnings: [`Descuento aplicado: ${rate * 100}%`]
    };
  }
}
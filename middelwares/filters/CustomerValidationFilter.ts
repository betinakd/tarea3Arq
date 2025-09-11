import { Order } from "../../models/Order";
import { ProcessingContext } from "../../utils/ProcessingContext";
import { OrderFilter } from "./OrderFilter";
import { CustomerService } from "../../services/customerService";
import { FilterResult } from "./FilterResult";

export class CustomerValidationFilter implements OrderFilter {
  name = "CustomerValidationFilter";
  private customerService = new CustomerService();

  async process(order: Order, context: ProcessingContext): Promise<FilterResult> {
    const errors: string[] = [];

    const customer = await this.customerService.getCustomer(order.customerId);

    if (!customer) {
      errors.push("Cliente no existe");
    } else if (!customer.isActive) {
      errors.push("Cliente inactivo");
    }

    return {
      success: true,
      order,
      errors,
      warnings: []
    };
  }
}

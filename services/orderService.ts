import { PipelineResult } from '../middelwares/filters/OrderPipeline';
import { Order } from '../models/Order';
import { InMemoryOrderRepository } from '../repositories/orderRepository';
import { ApiError } from '../utils/ApiError';

export class OrderService {
  private orderRepository: InMemoryOrderRepository;

  constructor(orderRepository: InMemoryOrderRepository = InMemoryOrderRepository.getInstance()) {
    this.orderRepository = orderRepository;
  }

  async getOrder(id: string): Promise<Order> {
    const order = await this.orderRepository.getOrderById(id);
    if (!order) {
      throw new ApiError(404, 'Order not found');
    }
    return order;
  }

  async getOrders(): Promise<Order[]> {
    return this.orderRepository.getAllOrders();
  }

  async createOrder(orderData: Order): Promise<Order> {
    if ( !orderData.items || orderData.items.length === 0) {
      throw new ApiError(400, 'Customer ID and items are required');
    }
      const newOrder: Order = {
    ...orderData,
    id: crypto.randomUUID(),
    createdAt: orderData.createdAt || new Date(),
    status: orderData.status || 'pending'
  };
    return this.orderRepository.createOrder(newOrder);
  }

  async createOrderWithStatus(orderStatus: PipelineResult): Promise<Order> {
    if (!orderStatus.filterResults) {
      throw new ApiError(400, 'Invalid order status');
    }
    this.orderRepository.createOrder(orderStatus.finalOrder);
    
    return this.orderRepository.createOrder(orderStatus.finalOrder);
  }

  async updateOrder(id: string, updates: Order): Promise<Order> {
    const updated = await this.orderRepository.updateOrder(id, updates);
    if (!updated) {
      throw new ApiError(404, 'Order not found');
    }
    return updated;
  }

  async deleteOrder(id: string): Promise<void> {
    const ok = await this.orderRepository.deleteOrder(id);
    if (!ok) {
      throw new ApiError(404, 'Order not found');
    }
  }
}
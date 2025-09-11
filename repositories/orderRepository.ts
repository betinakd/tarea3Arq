import { Order } from "../models/Order";

export interface OrderRepository {
  getAllOrders(): Promise<Order[]>;
  getOrderById(id: string): Promise<Order | null>;
  createOrder(order: Order): Promise<Order>;
  updateOrder(id: string, updates: Order): Promise<Order | null>;
  deleteOrder(id: string): Promise<boolean>;
}

export class InMemoryOrderRepository implements OrderRepository {
  private static instance: InMemoryOrderRepository;
  private orders: Order[] = [];

  private constructor() {}

  public static getInstance(): InMemoryOrderRepository {
    if (!InMemoryOrderRepository.instance) {
      InMemoryOrderRepository.instance = new InMemoryOrderRepository();
    }
    return InMemoryOrderRepository.instance;
  }

  async getAllOrders(): Promise<Order[]> {
    return this.orders;
  }

  async getOrderById(id: string): Promise<Order | null> {
    return this.orders.find(o => o.id === id) || null;
  }

  async createOrder(order: Order): Promise<Order> {
    const id = crypto.randomUUID();
    const newOrder: Order = { ...order, id };
    this.orders.push(newOrder);
    return newOrder;
  }

  async updateOrder(id: string, updates: Order): Promise<Order | null> {
    const idx = this.orders.findIndex(o => o.id === id);
    if (idx === -1) return null;
    const updated = { ...this.orders[idx], ...updates, id };
    this.orders[idx] = updated;
    return updated;
  }

  async deleteOrder(id: string): Promise<boolean> {
    const idx = this.orders.findIndex(o => o.id === id);
    if (idx === -1) return false;
    this.orders.splice(idx, 1);
    return true;
  }
}
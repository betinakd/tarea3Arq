import { Customer } from '../models/Customer';

export interface CustomerRepository {
  getAllCustomers(): Promise<Customer[]>;
  getCustomerById(id: string): Promise<Customer | null>;
  createCustomer(customer: Customer): Promise<Customer>;
  updateCustomer(id: string, updates: Customer): Promise<Customer | null>;
  deleteCustomer(id: string): Promise<boolean>;
}

export class InMemoryCustomerRepository implements CustomerRepository {
  private static instance: InMemoryCustomerRepository;
  private customers: Customer[] = [];

  private constructor() { }

  public static getInstance(): InMemoryCustomerRepository {
    if (!InMemoryCustomerRepository.instance) {
      InMemoryCustomerRepository.instance = new InMemoryCustomerRepository();
    }
    return InMemoryCustomerRepository.instance;
  }

  async getAllCustomers(): Promise<Customer[]> {
    return this.customers;
  }

  async getCustomerById(id: string): Promise<Customer | null> {
    return this.customers.find(customer => customer.id === id) || null;
  }

  async createCustomer(customer: Customer): Promise<Customer> {
    const id = crypto.randomUUID();
    const newCustomer: Customer = { ...customer, id };
    this.customers.push(newCustomer);
    return newCustomer;
  }

  async updateCustomer(id: string, customer: Customer): Promise<Customer | null> {
    const idx = this.customers.findIndex(c => c.id === id);
    if (idx === -1) return null;
    const updated = { ...this.customers[idx], ...customer, id };
    this.customers[idx] = updated;
    return updated;
  }

  async deleteCustomer(id: string): Promise<boolean> {
    const idx = this.customers.findIndex(c => c.id === id);
    if (idx === -1) return false;
    this.customers.splice(idx, 1);
    return true;
  }
}
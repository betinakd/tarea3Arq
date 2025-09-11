import { Customer } from '../models/Customer';
import { InMemoryCustomerRepository } from '../repositories/customerRepository';
import { ApiError } from '../utils/ApiError';

export class CustomerService {
    private customerRepository: InMemoryCustomerRepository;

    constructor(customerRepository: InMemoryCustomerRepository = InMemoryCustomerRepository.getInstance()) {
        this.customerRepository = customerRepository;
    }

    async getCustomer(id: string): Promise<Customer> {
        const customer = await this.customerRepository.getCustomerById(id);
        if (!customer) {
            throw new ApiError(404, 'Customer not found');
        }
        return customer;
    }

    async getAllCustomers(): Promise<Customer[]> {
        return this.customerRepository.getAllCustomers();
    }

    async createCustomer(customerData: Customer): Promise<Customer> {
        if (!customerData.name || !customerData.email) {
            throw new ApiError(400, 'Name and email are required');
        }
        return this.customerRepository.createCustomer(customerData);
    }

    async updateCustomer(id: string, customer: Customer): Promise<Customer> {
        const updated = await this.customerRepository.updateCustomer(id, customer);
        if (!updated) throw new ApiError(404, 'Customer not found');
        return updated;
    }

    async deleteCustomer(id: string): Promise<void> {
        const ok = await this.customerRepository.deleteCustomer(id);
        if (!ok) throw new ApiError(404, 'Customer not found');
    }
}

import { Request, Response, NextFunction } from 'express';
import { CustomerService } from '../services/customerService';
import { Customer } from '../models/Customer';

const customerService = new CustomerService();

export const getCustomers = async (req: Request, res: Response, next: NextFunction) => {
    const customers = await customerService.getAllCustomers();
    res.status(200).json(customers);
};

export const getCustomer = async (req: Request, res: Response, next: NextFunction) => {
    const { id } = req.params;
    const customer = await customerService.getCustomer(id);
    res.status(200).json(customer);
};

export const createCustomer = async (req: Request, res: Response, next: NextFunction) => {
    const customerData: Customer = req.body;
    const newCustomer = await customerService.createCustomer(customerData);
    res.status(201).json(newCustomer);
};

export const updateCustomer = async (req: Request, res: Response, next: NextFunction) => {
    const { id } = req.params;
    const updates: Customer = req.body;
    const updatedCustomer = await customerService.updateCustomer(id, updates);
    res.status(200).json(updatedCustomer);
};

export const deleteCustomer = async (req: Request, res: Response, next: NextFunction) => {
    const { id } = req.params;
    await customerService.deleteCustomer(id);
    res.status(204).send();
};
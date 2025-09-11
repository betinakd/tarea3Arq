import { Request, Response, NextFunction } from 'express';
import { OrderService } from '../services/orderService';
import { globalPipeline } from '../index';

const orderService = new OrderService();

/*export const processOrder = async (req: Request, res: Response, next: NextFunction) => {
    const orderData = req.body;
    const orderWithPipeline = await globalPipeline.process(orderData);
    if(orderWithPipeline.success === false) {
      throw new Error(`Order processing failed at filter: ${orderWithPipeline.failedAt}`);
    }
    const createOrder = await orderService.createOrder(orderWithPipeline.finalOrder);
    res.status(201).json(createOrder);
};*/

export const processOrder = async (req: Request, res: Response, next: NextFunction) => {
    const orderData = req.body;
    const orderWithPipeline = await globalPipeline.process(orderData);
    if (!orderWithPipeline.success) {
        return res.status(400).json({
                error: `Order processing failed at filter: ${orderWithPipeline.failedAt}`,
                details: orderWithPipeline
            });
    }
    const createOrder = await orderService.createOrder(orderWithPipeline.finalOrder);
    res.status(201).json(createOrder);
};

export const getOrderStatus = async (req: Request, res: Response, next: NextFunction) => {
    const { id } = req.params;
    const order = await orderService.getOrder(id);
    const result = await globalPipeline.process(order);
    res.status(200).json(result);
};

export const getPipelineConfig = async (req: Request, res: Response, next: NextFunction) => {
    const config = globalPipeline.getAviableFilters();
    res.status(200).json({ filters: config });
};

export const updatePipelineConfig = async (req: Request, res: Response, next: NextFunction) => {
  const config = req.body;
  globalPipeline.procesingContext.aviableFilters = config;
    res.status(200).json({ message: 'Updated', filters: globalPipeline.getAviableFilters() });
};
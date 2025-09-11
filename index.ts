import express from 'express';
import dotenv from 'dotenv';
import { errorConverter, errorHandler } from './middelwares/error/error';
import customerRoutes from './routes/customerRoutes';
import orderRoutes from './routes/orderRoutes';
import pipelineRoutes from './routes/pipelineRoutes';
import { OrderPipeline } from './middelwares/filters/OrderPipeline';
import { CustomerValidationFilter } from './middelwares/filters/CustomerValidationFilter';
import { DataIntegrityFilter } from './middelwares/filters/DataIntegrityFilter';
import { MembershipDiscountFilter } from './middelwares/filters/MembershipDiscountFilter';
import { TaxCalculationFilter } from './middelwares/filters/TaxCalculationFilter';
import { ProductValidationFilter } from './middelwares/filters/ProductValidationFilter';
import { VolumeDiscountFilter } from './middelwares/filters/VolumeDiscountFilter';
import { ProcessingContext } from './utils/ProcessingContext';

dotenv.config();
const PORT = process.env.PORT || 3000;
export const globalPipeline = new OrderPipeline();

globalPipeline.addFilter(new CustomerValidationFilter());
globalPipeline.addFilter(new DataIntegrityFilter());
globalPipeline.addFilter(new MembershipDiscountFilter());
globalPipeline.addFilter(new TaxCalculationFilter());
globalPipeline.addFilter(new ProductValidationFilter());
globalPipeline.addFilter(new VolumeDiscountFilter());


const app = express();
app.use(express.json());

app.use(customerRoutes);
app.use(orderRoutes);
app.use(pipelineRoutes);

app.use(errorConverter);
app.use(errorHandler);

app.listen(PORT, () => {
  console.log(`Server running in port ${PORT}`);
});

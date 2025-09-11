import { Router } from 'express';
import { processOrder, getOrderStatus, getPipelineConfig, updatePipelineConfig } from '../controllers/pipelines';

const router = Router();

router.post('/orders/process', processOrder);
router.get('/orders/:id/status', getOrderStatus);
router.get('/pipeline/config', getPipelineConfig);
router.put('/pipeline/config', updatePipelineConfig);

export default router;
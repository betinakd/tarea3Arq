import { Order } from "../../models/Order";
import { ProcessingContext } from "../../utils/ProcessingContext";
import { OrderFilter } from "./OrderFilter";
import { FilterResult } from "./FilterResult";

export interface PipelineConfig {
  timeout?: number;
}

export interface PipelineResult {
  success: boolean;
  finalOrder: Order;
  filterResults: FilterResult[];
  executionTime: number;
  failedAt?: string;
}

export class OrderPipeline {
  filters: OrderFilter[] = [];
  procesingContext: ProcessingContext = new ProcessingContext();

  addFilter(filter: OrderFilter): void {
    this.filters.push(filter);
    this.procesingContext.addFilter(filter.name);
  }

  removeFilter(filterName: string): void {
  this.filters = this.filters.filter(f => f.name !== filterName);
    this.procesingContext.removeFilter(filterName);
  }

async process(order: Order, config: PipelineConfig = {}): Promise<PipelineResult> {
  const startTime = Date.now();
  const filterResults: FilterResult[] = [];
  let currentOrder = { ...order };
  let success = true;
  let failedAt: string | undefined;

  for (const filter of this.filters) {
    if (this.procesingContext.aviableFilters.includes(filter.name)) {
      console.log(`Ejecutando filtro: ${filter.name}`);

      try {
        const result = await filter.process(currentOrder, this.procesingContext);
        filterResults.push(result);
        currentOrder = result.order;
        if (!result.success && !failedAt) {
          success = false;
          failedAt = filter.name;
        }
      } catch (error) {
        filterResults.push({
          success: false,
          order: currentOrder,
          errors: [`Error in ${filter.name}: ${(error as Error).message}`],
          warnings: []
        });
          success = false;
        if (!failedAt) failedAt = filter.name;
      }
    }
  }

  const executionTime = Date.now() - startTime;
  return {
    success,
    finalOrder: currentOrder,
    filterResults,
    executionTime,
    failedAt
  };
}

  public getAviableFilters(): string[] {
    return this.procesingContext.getAviableFilters();
  }
}
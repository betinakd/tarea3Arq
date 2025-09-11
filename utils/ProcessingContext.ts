export class ProcessingContext {
  existingFilters: string[];
  aviableFilters: string[];

  constructor() {
    this.existingFilters = [
      "CustomerValidationFilter",
      "ProductValidationFilter",
      "InventoryCheckFilter",
      "PaymentValidationFilter",
      "DataIntegrityFilter",
      "MembershipDiscountFilter",
      "TaxCalculationFilter",
      "VolumeDiscountFilter"
    ];

    this.aviableFilters = [
      "CustomerValidationFilter",
      "ProductValidationFilter",
      "InventoryCheckFilter",
      "PaymentValidationFilter",
      "DataIntegrityFilter",
      "MembershipDiscountFilter",
      "TaxCalculationFilter",
      "VolumeDiscountFilter"
    ];
  }

  public addFilter(filterName: string): void {
    if (!this.aviableFilters.includes(filterName) && this.existingFilters.includes(filterName)) {
      this.aviableFilters.push(filterName);
    }
  }

  public removeFilter(filterName: string): void {
    this.aviableFilters = this.aviableFilters.filter(f => f !== filterName);
  }

  public getAviableFilters(): string[] {
    return this.aviableFilters;
  }
}

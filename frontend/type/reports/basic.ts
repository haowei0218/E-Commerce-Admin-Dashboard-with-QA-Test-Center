import { order } from "../orders/base.type";

export type KPIBasicPointer = {
  current_value: number;
  previous_period_value: number;
  different_value: number;
  growth_rate: number;
};

export type OverViewPayload = {
  startDate: string | undefined;
  endDate: string | undefined;
};

export type ReportsDailyRevenuePayload = {
  startDate: string | undefined;
  endDate: string | undefined;
  page: number;
  pageSize: number;
};

export type OverViewResponse = {
  getReportsOverView: {
    NetRevenue: KPIBasicPointer;
    TotalOrders: KPIBasicPointer;
    AverageOrderValue: KPIBasicPointer;
    NewCustomers: KPIBasicPointer;
  };
};

export type OrderStatusSummary = {
  value: number;
  share_value: number;
};

export type fetchReportsOrderStatusSummaryResponse = {
  getReportsOrderStatusSummary: {
    completed_orders: OrderStatusSummary;
    processing_orders: OrderStatusSummary;
    pending_orders: OrderStatusSummary;
    cancelled_orders: OrderStatusSummary;
  };
};

export type topProduct = {
  product_id: string;
  product_name: string;
  product_image_url: string;
  total_price: number;
  total_quantity: number;
};

export type fetchReportTopProductResponse = {
  getReportsTopProducts: {
    result: topProduct[];
  };
};

export type dailyRevenue = {
  revenue: number;
  date: string;
};

export type fetchReportDailyRevenueResponse = {
  getReportsDailyRevenue: {
    result: dailyRevenue[];
  };
};

export type fetchReportsSalesOverViewResponse = {
  getReportsSalesOverView: {
    GrossRevenue: KPIBasicPointer;
    NetRevenue: KPIBasicPointer;
    AverageOrderValue: KPIBasicPointer;
    RefundRate: KPIBasicPointer;
    TotalOrders: KPIBasicPointer;
  };
};

export type orderPerformance = {
  current_value: number;
  growth_rate: number;
};

export type fetchOrdersPerformanceResponse = {
  getReportsOrderPerformance: {
    total_orders: orderPerformance;
    completed_orders: orderPerformance;
    cancelled_orders: orderPerformance;
    average_fulfillment_time: orderPerformance;
  };
};

export type repeatPurchaseRate = {
  purchasing_customers: number;
  returning_rate: number;
};

export type segmentation = {
  customer_level: string;
  customer_count: number;
  customer_share: number;
  revenue_share: number;
};

export type fetchReportsCustomersSegmentationResponse = {
  getReportsCustomerSegmentation: {
    result: segmentation[];
    no_transaction_history_customer_count: number;
  };
};

export type fetchReportsCustomersAnalyzeResponse = {
  getReportsCustomersAnalyzeConsumptionFrequency: {
    average_purchases_count: number;
    average_transaction_value: number;
  };
};

export type fetchReportsCustomersOverviewRespones = {
  getReportsCustomersOverView: {
    total_customers: KPIBasicPointer;
    new_signup_customers: KPIBasicPointer;
    returning_customers: KPIBasicPointer;
    repeat_purchase_rate: repeatPurchaseRate;
  };
};

export type consumptionLevelTopCustomer = {
  id: string;
  name: string;
  total_orders: number;
  cumulative_spend_amount: number;
};

export type fetchConsumptionLevelTopCustomersResponse = {
  getReportsConsumptionLevelTopCustomers: {
    result: consumptionLevelTopCustomer[];
  };
};

export type fetchReportsCustomersConversionRateResponse = {
  getReportsCustomersConversionRate: {
    new_signup_customers: number;
    returning_customers: number;
    retruning_rate: string;
  };
};

export type fetchReportsProductsOverviewResponse = {
  getReportsProductPerformanceOverView: {
    topProduct: {
      product_name: string;
      purchase_quantity: number;
    };
    ProductRevenueShare: {
      current_value: number;
      different_value: number;
    };
    ProductSold: {
      current_value: number;
      different_value: number | null;
    };
    refundedRate: {
      current_value: number;
      different_value: number;
    };
  };
};

export type fetchReportsProductsPerformanceComparsionResponse = {
  getReportsProductPerformanceComparsion: {
    total_revenue: {
      current_value: number;
      previous_period_value: number;
      different_value: number;
      growth_rate: number;
    };
    total_sales_products: {
      current_value: number;
      previous_period_value: number;
      different_value: number;
      growth_rate: number;
    };
    average_product_price: {
      current_value: number;
      previous_period_value: number;
      different_value: number;
      growth_rate: number;
    };
  };
};

export type reportsProductPerformance = {
  product_id: string;
  product_name: string;
  product_sku: string | null;
  product_image_url: string;
  current_quantity: number;
  previous_quantity: number;
  current_revenue: number;
  previous_revenue: number;
  growth_rate: number;
  revenue_share: number;
};

export type fetchReportsProductPerformanceResponse = {
  getReportsProductPerformance: {
    result: reportsProductPerformance[];
    total_products: number;
  };
};

import { gql } from "@apollo/client";

export const GET_REPORTS_OVERVIEW = /* GraphQL */ `
  query getReportOverView($input: OverViewPayload) {
    getReportsOverView(input: $input) {
      NetRevenue {
        current_value
        previous_period_value

        growth_rate
        different_value
      }
      TotalOrders {
        current_value
        previous_period_value

        growth_rate
        different_value
      }
      AverageOrderValue {
        current_value
        previous_period_value

        growth_rate
        different_value
      }
      NewCustomers {
        current_value
        previous_period_value

        growth_rate
        different_value
      }
    }
  }
`;

export const GET_REPROTS_ORDER_STATUS_SUMMARY = /* GraphQL */ `
  query GetReportOrderStatusSummary($input: OverViewPayload) {
    getReportsOrderStatusSummary(input: $input) {
      completed_orders {
        value
        share_value
      }
      processing_orders {
        value
        share_value
      }
      pending_orders {
        value
        share_value
      }
      cancelled_orders {
        value
        share_value
      }
    }
  }
`;

export const GET_REPORTS_TOP_PRODUCTS = /* GraphQL */ `
  query GetReportTopProducts($input: OverViewPayload) {
    getReportsTopProducts(input: $input) {
      result {
        product_id
        product_name
        product_image_url
        total_price
        total_quantity
      }
    }
  }
`;

export const GET_REPORTS_DAILY_REVENUE = /* GraphQL */ `
  query GetReportDailyRevenue($input: ReportsDailyRevenuePayload) {
    getReportsDailyRevenue(input: $input) {
      result {
        date
        revenue
      }
    }
  }
`;

export const GET_REPORT_SALES_OVERVIEW = /* GraphQL */ `
  query GetSalesOverView($input: OverViewPayload) {
    getReportsSalesOverView(input: $input) {
      GrossRevenue {
        current_value
        previous_period_value
        different_value
        growth_rate
      }
      NetRevenue {
        current_value
        previous_period_value
        different_value
        growth_rate
      }
      AverageOrderValue {
        current_value
        previous_period_value
        different_value
        growth_rate
      }
      RefundRate {
        current_value
        previous_period_value
        different_value
        growth_rate
      }
      TotalOrders {
        current_value
        previous_period_value
        different_value
        growth_rate
      }
    }
  }
`;

export const GET_ORDERS_PERFORMANCE = /* GraphQL */ `
  query GetOrderPerformance($input: OverViewPayload) {
    getReportsOrderPerformance(input: $input) {
      total_orders {
        current_value
        growth_rate
      }
      completed_orders {
        current_value
        growth_rate
      }
      cancelled_orders {
        current_value
        growth_rate
      }
      average_fulfillment_time {
        current_value
        growth_rate
      }
    }
  }
`;

export const GET_REPORTS_CUSTOMERS_OVERVIEW = /* GraphQL */ `
  query GetReportsCustomersOverView($input: OverViewPayload) {
    getReportsCustomersOverView(input: $input) {
      total_customers {
        current_value
        previous_period_value
        different_value
        growth_rate
      }
      new_signup_customers {
        current_value
        previous_period_value
        different_value
        growth_rate
      }
      returning_customers {
        current_value
        previous_period_value
        different_value
        growth_rate
      }
      repeat_purchase_rate {
        purchasing_customers
        returning_rate
      }
    }
  }
`;

export const GET_REPORTS_CUSTOMERS_SEGMENTATION = /* GraphQL */ `
  query GetReportsCustomerSegmentation($input: OverViewPayload) {
    getReportsCustomerSegmentation(input: $input) {
      result {
        customer_level
        customer_count
        customer_share
        revenue_share
      }
      no_transaction_history_customer_count
    }
  }
`;

export const GET_REPORTS_CUSTOMERS_ANALYZE = /* GraphQL */ `
  query GetReportsCustomersAnalyzeConsumptionFrequency(
    $input: OverViewPayload
  ) {
    getReportsCustomersAnalyzeConsumptionFrequency(input: $input) {
      average_purchases_count
      average_transaction_value
    }
  }
`;

export const GET_CONSUMPTION_LEVEL_TOP_CUSTOMER = /* GraphQL */ `
  query GetReportsConsumptionLevelTopCustomers($input: OverViewPayload) {
    getReportsConsumptionLevelTopCustomers(input: $input) {
      result {
        id
        name
        total_orders
        cumulative_spend_amount
      }
    }
  }
`;

export const GET_REPORTS_CUSTOMER_CONVERSION_RATE = /* GraphQL */ `
  query GetReportsCustomersConversionRate($input: OverViewPayload) {
    getReportsCustomersConversionRate(input: $input) {
      new_signup_customers
      returning_customers
      retruning_rate
    }
  }
`;

export const GET_REPORTS_PRODUCTS_OVERVIEW = /* GraphQL */ `
  query GetReportsProductPerformanceOverView($input: OverViewPayload) {
    getReportsProductPerformanceOverView(input: $input) {
      topProduct {
        product_name
        purchase_quantity
      }
      ProductRevenueShare {
        current_value
        different_value
      }
      ProductSold {
        current_value
        different_value
      }
      refundedRate {
        current_value
        different_value
      }
    }
  }
`;

export const GET_REPORTS_PRODUCTS_PERFORMANCE_COMPARSION = /* GraphQL */ `
  query GetReportsProductPerformanceComparsion($input: OverViewPayload) {
    getReportsProductPerformanceComparsion(input: $input) {
      total_revenue {
        current_value
        previous_period_value
        different_value
        growth_rate
      }
      total_sales_products {
        current_value
        previous_period_value
        different_value
        growth_rate
      }
      average_product_price {
        current_value
        previous_period_value
        different_value
        growth_rate
      }
    }
  }
`;

export const GET_REPORTS_PRODUCTS_PERFORMANCE = /* GraphQL */ `
  query GetReportsProductPerformance($input: ReportsDailyRevenuePayload) {
    getReportsProductPerformance(input: $input) {
      result {
        product_id
        product_name
        product_sku
        product_image_url
        current_quantity
        previous_quantity
        current_revenue
        previous_revenue
        growth_rate
        revenue_share
      }
      total_products
    }
  }
`;

import { gql } from "@apollo/client";

export const GET_REPORTS_OVERVIEW = /* GraphQL */`
query getReportOverView($input: OverViewPayload) {
  getReportOverView(input: $input) {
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
`

export const GET_REPROTS_ORDER_STATUS_SUMMARY = /* GraphQL */`
query GetReportOrderStatusSummary($input: OverViewPayload) {
  getReportOrderStatusSummary(input: $input) {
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

`

export const GET_REPORTS_TOP_PRODUCTS = /* GraphQL */ `
query GetReportTopProducts($input: OverViewPayload) {
  getReportTopProducts(input: $input) {
    result {
      product_id
      product_name
      product_image_url
      total_price
      total_quantity
    }
  }
}
`

export const GET_REPORTS_DAILY_REVENUE = /* GraphQL */`
  query GetReportDailyRevenue($input: OverViewPayload) {
  getReportDailyRevenue(input: $input) {
    result {
      date
      revenue
    }
  }
}

`

export const GET_REPORT_SALES_OVERVIEW = /* GraphQL */`
query GetSalesOverView($input: OverViewPayload) {
  getSalesOverView(input: $input) {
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
    RefundCount {
      current_value
      previous_period_value
      different_value
      growth_rate
    }
  }
}
`

export const GET_ORDERS_PERFORMANCE = /* GraphQL */`
query GetOrderPerformance($input: OverViewPayload) {
  getOrderPerformance(input: $input) {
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

`
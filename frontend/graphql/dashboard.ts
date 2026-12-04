export const GET_DASHBOARD_STATISTICS = /* GraphQL */`
query Query {
  InitDashboardStatistics {
    total_orders_amount
    total_orders
    new_register_customer
    average_orders_value
  }
}
`

export const GET_DASHBOARD_ATTENTION = /* GraphQL */`
query Query {
InitNeedAttentionList {
    low_stock_products
    shipping_orders
    refunded_request
  }
}
`

export const GET_ORDERS_WITH_DASHBOARD = /* GraphQL */`
query Query {
InitOrder {
    list {
      order_number
      order_status
      total_amount
      created_at
      customer
    }
  }
}
`
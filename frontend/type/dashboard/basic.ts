export type fetchDashboardNeedAttentionResponse = {
    InitNeedAttentionList: {
        low_stock_products: number
        shipping_orders: number
        refunded_request: number
    }
}

export type fetchDashboardStatisticsResponse = {
    InitDashboardStatistics: {
        total_orders_amount: number
        total_orders: number
        new_register_customer: number
        average_orders_value: number
    }
}

export type orderWithDashboard = {
    order_number: string
    order_status: string
    total_amount: number
    created_at: string
    customer: string
}

export type DashboardStatisticsPayload = {
    dateType: 'today' | 'last_week' | 'this_month',
}

export type fetchOrderWithDashboardResponse = {
    InitOrder: {
        list: orderWithDashboard[]
    }
}


import { order } from "../orders/base.type"

export type KPIBasicPointer = {
    current_value: number
    previous_period_value: number
    different_value: number
    growth_rate: number
}

export type OverViewPayload = {
    startDate: string | undefined
    endDate: string | undefined
}

export type OverViewResponse = {
    getReportOverView: {
        NetRevenue: KPIBasicPointer
        TotalOrders: KPIBasicPointer
        AverageOrderValue: KPIBasicPointer
        NewCustomers: KPIBasicPointer
    }
}


export type OrderStatusSummary = {
    value: number
    share_value: number
}

export type fetchReportsOrderStatusSummaryResponse = {
    getReportOrderStatusSummary: {
        completed_orders: OrderStatusSummary
        processing_orders: OrderStatusSummary
        pending_orders: OrderStatusSummary
        cancelled_orders: OrderStatusSummary
    }
}


export type topProduct = {
    product_id: string
    product_name: string
    product_image_url: string
    total_price: number
    total_quantity: number
}


export type fetchReportTopProductResponse = {
    getReportTopProducts: {
        result: topProduct[]
    }
}

export type dailyRevenue = {
    revenue: number
    date: string
}

export type fetchReportDailyRevenueResponse = {
    getReportDailyRevenue: {
        result: dailyRevenue[]
    }
}

export type fetchReportsSalesOverViewResponse = {
    getSalesOverView: {
        GrossRevenue: KPIBasicPointer,
        NetRevenue: KPIBasicPointer,
        AverageOrderValue: KPIBasicPointer,
        RefundCount: KPIBasicPointer
    }
}

export type orderPerformance = {
    current_value: number
    growth_rate: number
}

export type fetchOrdersPerformanceResponse = {
    getOrderPerformance: {
        total_orders: orderPerformance
        completed_orders: orderPerformance
        cancelled_orders: orderPerformance
        average_fulfillment_time: orderPerformance
    }
}
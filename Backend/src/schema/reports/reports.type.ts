import { gql } from "graphql-tag";
import { mergeTypeDefs } from "@graphql-tools/merge";



export const OverViewPayload = gql`
    input OverViewPayload {
        startDate:String
        endDate:String
    }
`

export const KPIBasicPointer = gql`
    type KPIBasicPointer{
        current_value: Float
        previous_period_value: Float
        different_value: Float
        growth_rate: Float
    }
`

export const OverViewResponse = gql`
    type OverViewResponse {
        NetRevenue:KPIBasicPointer
        TotalOrders:KPIBasicPointer
        AverageOrderValue:KPIBasicPointer
        NewCustomers:KPIBasicPointer
    }

`

export const OrderStatusSummary = gql`
    type OrderStatusSummary {
        value:Int
        share_value:Float
    }

`

export const ReportOrderStatusSummaryResponse = gql`
    type ReportOrderStatusSummaryResponse {
        completed_orders:OrderStatusSummary
        processing_orders:OrderStatusSummary
        pending_orders:OrderStatusSummary
        cancelled_orders:OrderStatusSummary
    }
`

export const TopProduct = gql`
    type TopProduct {
        product_id:String
        product_name:String
        product_image_url:String
        total_price:Float
        total_quantity:Int
    }
`

export const ReportsTopProductsResposne = gql`
    type ReportsTopProductsResposne {
        result:[TopProduct]
    }
`

export const dailyRevenue = gql`
    type dailyRevenue{
        revenue:Int
        date:String
    }
`

export const ReportsDailyRevenueResponse = gql`
    type ReportsDailyRevenueResponse {
        result:[dailyRevenue]
    }

`

export const SalesOverViewResponse = gql`
    type SalesOverViewResponse {
        GrossRevenue:KPIBasicPointer
        NetRevenue:KPIBasicPointer
        AverageOrderValue:KPIBasicPointer
        RefundCount:KPIBasicPointer
    }
`

export const OrderPerformance = gql`
    type OrderPerformance {
        current_value:Int
        growth_rate: Float
    }
`

export const OrderPerformanceResponse = gql`
    type OrderPerformanceResponse {
        total_orders:OrderPerformance
        completed_orders:OrderPerformance
        cancelled_orders:OrderPerformance
        average_fulfillment_time:OrderPerformance
    }
`

export const topProductResult = gql`
    type topProductResult{
        product_name:String
        purchase_quantity:Int
    }
`
export const ProductPerformanceKPIPointer = gql`
    type ProductPerformanceKPIPointer {
        current_value: Float
        different_value: Float
    }


`

export const ProductPerformanceViewKPIResponse = gql`
    type ProductPerformanceViewKPIResponse {
        topProduct: topProductResult
        ProductRevenueShare:ProductPerformanceKPIPointer
        ProductSold:ProductPerformanceKPIPointer
        refundedRate: ProductPerformanceKPIPointer
    }
`

export const ProductPerformanceComparsionResponse = gql`
    type ProductPerformanceComparsionResponse {
        total_revenue:KPIBasicPointer
        total_sales_products:KPIBasicPointer
        average_product_price:KPIBasicPointer
    }
`

export const productPerformance = gql`
    type productPerformance {
        product_id:String
        product_name:String
        product_sku:Int
        product_image_url:String
        current_quantity:Int
        previous_quantity:Int
        current_revenue:Int
        previous_revenue:Int
        growth_rate:Float
        revenue_share:Float
    }
`

export const ProductPerformanceResponse = gql`
    type ProductPerformanceResponse {
        result:[productPerformance]
    }

`



export const MergeReportsTypeDefs = mergeTypeDefs([OverViewPayload, KPIBasicPointer, OverViewResponse, OrderStatusSummary, ReportOrderStatusSummaryResponse, TopProduct, ReportsTopProductsResposne, dailyRevenue, ReportsDailyRevenueResponse, SalesOverViewResponse, OrderPerformance, OrderPerformanceResponse, topProductResult, ProductPerformanceKPIPointer, ProductPerformanceViewKPIResponse, ProductPerformanceComparsionResponse, productPerformance, ProductPerformanceResponse])
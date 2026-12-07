import { gql } from 'graphql-tag'
import { mergeTypeDefs } from '@graphql-tools/merge'

export const InitOrders = gql`
  type InitOrders{
    order_number:String
    order_status:String
    total_amount:Int
    created_at:String
    customer:String
  }
`

export const fetchOrderDetailsResponse = gql`
  type fetchOrderDetailsResponse {
    list:[InitOrders]
  }


`

export const InitDashboardResponse = gql`
  type InitDashboardResponse {
    total_orders_amount:Int
    total_orders:Int
    new_register_customer:Int
    average_orders_value:Int
  }
`

export const InitNeedAttentionResult = gql`
  type InitNeedAttentionResult {
    low_stock_products:Int
    shipping_orders:Int
    refunded_request:Int
  }
`

export const InitDashboardStatisticsPayload = gql`
  input InitDashboardStatisticsPayload {
    dateType:String
  }
`

export const MergeDashboardTypeDefs = mergeTypeDefs([InitNeedAttentionResult, InitDashboardResponse, InitOrders, fetchOrderDetailsResponse, InitDashboardStatisticsPayload])
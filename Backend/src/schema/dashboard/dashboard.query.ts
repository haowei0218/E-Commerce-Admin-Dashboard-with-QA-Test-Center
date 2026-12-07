import { gql } from 'graphql-tag'
import { InitDashboardResponse, InitOrders, InitNeedAttentionResult, fetchOrderDetailsResponse, InitDashboardStatisticsPayload } from './dashboard.type.js'

export const MergeDashboardQuery = gql`
  ${InitDashboardResponse}
  ${InitOrders}
  ${InitNeedAttentionResult}
  ${fetchOrderDetailsResponse}
  ${InitDashboardStatisticsPayload}
  type Query {
    InitDashboardStatistics(input:InitDashboardStatisticsPayload): InitDashboardResponse!
    InitOrder(input:InitDashboardStatisticsPayload):fetchOrderDetailsResponse
    InitNeedAttentionList(input:InitDashboardStatisticsPayload):InitNeedAttentionResult
  }
`

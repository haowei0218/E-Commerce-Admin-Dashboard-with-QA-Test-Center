import { gql } from 'graphql-tag'
import { InitDashboardResponse, InitOrders, InitNeedAttentionResult ,fetchOrderDetailsResponse} from './dashboard.type.js'

export const MergeDashboardQuery = gql`
  ${InitDashboardResponse}
  ${InitOrders}
  ${InitNeedAttentionResult}
  ${fetchOrderDetailsResponse}
  type Query {
    InitDashboardStatistics: InitDashboardResponse!
    InitOrder:fetchOrderDetailsResponse
    InitNeedAttentionList:InitNeedAttentionResult
  }
`

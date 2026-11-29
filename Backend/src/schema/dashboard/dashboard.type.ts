import { gql } from 'graphql-tag'

export const AllMethodsStatisticsResponse = gql`
  type AllMethodsStatisticsResponse {
    total_orders: Int
    total_users: Int
    total_products: Int
    total_customers: Int
  }
`

import { gql } from 'graphql-tag'
import { AllMethodsStatisticsResponse } from './dashboard.type.js'

export const MergeDashboardQuery = gql`
  ${AllMethodsStatisticsResponse}
  type Query {
    getAllMethodsStatistics: AllMethodsStatisticsResponse!
  }
`

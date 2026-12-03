import { gql } from 'graphql-tag'
import { getOrdersResponse, getOrdersByIdResponse, ordersFilterInput, getAllOrdersResponse, getOrdersStatisticsResponse, fetchOrderByCustomerIdResponse, fetchOrderStatisticsByCustomerResponse } from './orders.type.js'


export const OrdersQuery = gql`
    ${getOrdersResponse}
    ${getOrdersByIdResponse}
    ${ordersFilterInput}
    ${getAllOrdersResponse}
    ${getOrdersStatisticsResponse}
    ${fetchOrderByCustomerIdResponse}
    ${fetchOrderStatisticsByCustomerResponse}
    type Query{
        getOrders(input:ordersFilterInput):getOrdersResponse!
        getOrderById(id:ID!):getOrdersByIdResponse!
        getAllOrders:getAllOrdersResponse!
        getOrdersStatistics:getOrdersStatisticsResponse!
        getOrderByCustomerId(id:String):fetchOrderByCustomerIdResponse
        getOrderStatisticsByCustomerId(id:String):fetchOrderStatisticsByCustomerResponse

    }
`
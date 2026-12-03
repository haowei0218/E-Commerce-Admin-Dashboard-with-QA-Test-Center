import { mergeTypeDefs } from '@graphql-tools/merge'
import { gql } from 'graphql-tag'
export const Customer = gql`
 type Customer {
    id:String
    name:String
    password:String
    email:String!
    phone:String
    status:String
    created_at:String!
    updated_at:String
 }
`

export const RegisterCustomerPayload = gql`
    input RegisterCustomerPayload{
        name:String
        email:String!
        password:String!
        phone:String
        status:String
}
`

export const RegisterCustomerResponse = gql`
    type RegisterCustomerResponse {
       data:Customer
       registerResult:Boolean
    }
`

export const FetchCustomersResponse = gql`
    type FetchCustomersResponse {
        data:[Customer]
        totalCount:Int
    }
`

export const dateRange = gql`
    input dateRange {
        from:String
        to:String
    }
`

export const FetchCustomersPayload = gql`
    input FetchCustomersPayload {
        status:String
        keyword:String
        page:Int
        pageSize:Int
        dateRange:dateRange
    }
`


export const UpdateCustomerStatusPayload = gql`
    input UpdateCustomerStatusPayload{
        id:String
        status:String
    }
`

export const UpdateCustomerStatusResponse = gql`
    type UpdateCustomerStatusResponse{
        data:Customer
    }

`

export const FetchCustomersStatisticsResponse = gql`
    type FetchCustomersStatisticsResponse {
        total_customers:Int
        active_customers:Int
        inactive_customers:Int
        today_registered_customers:Int
    }
`

export const FetchCustomerByIdResponse = gql`
    type FetchCustomerByIdResponse {
        result:Customer
    }
`


export const MergeCustomersTypeDefs = mergeTypeDefs([Customer, RegisterCustomerPayload, RegisterCustomerResponse, FetchCustomersResponse, FetchCustomersPayload, UpdateCustomerStatusResponse, UpdateCustomerStatusPayload, FetchCustomersStatisticsResponse, dateRange, FetchCustomerByIdResponse])
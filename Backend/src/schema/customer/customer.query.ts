import { gql } from "graphql-tag";
import { FetchCustomersPayload, FetchCustomersResponse, RegisterCustomerPayload, RegisterCustomerResponse,UpdateCustomerStatusResponse ,FetchCustomersStatisticsResponse,FetchCustomerByIdResponse} from "./customer.type.js";
export const CustomerQueryDefs = gql`
    ${RegisterCustomerPayload}
    ${RegisterCustomerResponse}
    ${FetchCustomersPayload}
    ${FetchCustomersResponse}
    ${FetchCustomersStatisticsResponse}
    ${FetchCustomerByIdResponse}
    type Query{
        getCustomers(input:FetchCustomersPayload):FetchCustomersResponse
        getCustomersStatistics:FetchCustomersStatisticsResponse
        getCustomerById(id:String):FetchCustomerByIdResponse
    }
`
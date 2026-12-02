import { gql } from "graphql-tag";
import { FetchCustomersPayload, FetchCustomersResponse, RegisterCustomerPayload, RegisterCustomerResponse,UpdateCustomerStatusResponse } from "./customer.type.js";
export const CustomerQueryDefs = gql`
    ${RegisterCustomerPayload}
    ${RegisterCustomerResponse}
    ${FetchCustomersPayload}
    ${FetchCustomersResponse}
    type Query{
        getCustomers(input:FetchCustomersPayload):FetchCustomersResponse
    }




`
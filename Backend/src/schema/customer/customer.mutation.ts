import { gql } from "graphql-tag";
import { FetchCustomersPayload, FetchCustomersResponse, RegisterCustomerPayload, RegisterCustomerResponse, UpdateCustomerStatusResponse,UpdateCustomerStatusPayload } from "./customer.type.js";
export const CustomerMutationDefs = gql`
    ${RegisterCustomerPayload}
    ${RegisterCustomerResponse}
    ${UpdateCustomerStatusPayload}
    type Mutation{
        registerCustomer(input:RegisterCustomerPayload):RegisterCustomerResponse
        updateCustomerStatus(input:UpdateCustomerStatusPayload):UpdateCustomerStatusResponse!
    }




`
import { fetchCustomerPayload } from "@/type/customers/basic.type";
import { apiUrl } from "./utils";
import { GET_CUSTOMER_BY_ID, GET_CUSTOMERS, GET_CUSTOMERS_STATISTICS } from "@/graphql/customers";
import { fetchAPI } from "./api-hook";
import { Response } from "@/type/api.response.type";
export async function getCustomers(filter: fetchCustomerPayload) {
    const result = await fetchAPI<'GetCustomers'>(apiUrl, GET_CUSTOMERS, { input: filter })
    return result
}

export async function getCustomersStatistics() {
    const result = await fetchAPI<'GetCustomersStatistics'>(apiUrl, GET_CUSTOMERS_STATISTICS, {})
    return result
}

export async function getCustomerById(id: string): Promise<Response['GetCustomerById']> {
    const result = await fetchAPI<'GetCustomerById'>(apiUrl, GET_CUSTOMER_BY_ID, { id: id })
    return result
}
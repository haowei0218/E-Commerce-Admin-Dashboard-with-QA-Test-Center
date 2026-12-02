import { fetchCustomerPayload } from "@/type/customers/basic.type";
import { apiUrl } from "./utils";
import { GET_CUSTOMERS } from "@/graphql/customers";
import { fetchAPI } from "./api-hook";
export async function getCustomers(filter: fetchCustomerPayload) {
    const result = await fetchAPI<'GetCustomers'>(apiUrl, GET_CUSTOMERS, { input: filter })
    return result
}
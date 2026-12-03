import { ServerContext } from "../../type/admin-users/basic.js";
import { fetchCustomerPayload } from "../../type/customer/basic.js";
import { fetchCustomerById, fetchCustomers, fetchCustomersStatistics } from "../../utils/customer.js";

export const CustomerQueryResolvers = {
    Query: {
        getCustomers: async (_parent: unknown, { input }: { input: fetchCustomerPayload }, context: ServerContext) => {
            return fetchCustomers(input, context)
        },
        getCustomersStatistics: async (_parent: unknown, { }, context: ServerContext) => {
            return fetchCustomersStatistics(context)
        },
        getCustomerById: async (_parent: unknown, { id }: { id: string }, context: ServerContext) => {
            return fetchCustomerById(id, context)
        }
    }
}
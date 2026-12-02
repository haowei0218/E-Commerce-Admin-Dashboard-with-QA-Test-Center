import { ServerContext } from "../../type/admin-users/basic.js";
import { fetchCustomerPayload } from "../../type/customer/basic.js";
import { fetchCustomers } from "../../utils/customer.js";

export const CustomerQueryResolvers = {
    Query: {
        getCustomers: async (_parent: unknown, { input }: { input: fetchCustomerPayload }, context: ServerContext) => {
            return fetchCustomers(input, context)
        }
    }
}
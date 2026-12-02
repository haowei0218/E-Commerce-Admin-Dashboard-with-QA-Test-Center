import { ServerContext } from "../../type/admin-users/basic.js";
import { customer, registerCustomerPayload, updateCustomerStatusPayload } from "../../type/customer/basic.js";
import { registerCustomer, updateCustomerStatus } from "../../utils/customer.js";

export const CustomerMutationResolvers = {
    Mutation: {
        registerCustomer: async (_parent: unknown, { input }: { input: registerCustomerPayload }, context: ServerContext) => {
            const result = await registerCustomer(input, context)
            console.log('result', result)
            return result
        },
        updateCustomerStatus: async (_parent: unknown, { input }: { input: updateCustomerStatusPayload }, context: ServerContext) => {
            return updateCustomerStatus(input, context)
        }
    }
}   
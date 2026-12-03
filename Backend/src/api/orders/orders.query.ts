import { ServerContext } from "../../type/admin-users/basic.js";
import { orderFilterPayload } from "../../type/orders/basic.js";
import { fetchOrders, fetchOrderById, fetchAllOrders, fetchOrdersStatistics, fetchOrderByCustomerId, fetchOrdersStatisticsByCustomerId } from "../../utils/orders.js";

export const OrdersQueryResolvers = {
    Query: {
        getOrders: async (_parent: unknown, { input }: { input: orderFilterPayload }, context: ServerContext) => {
            return await fetchOrders(input, context)
        },
        getOrderById: async (_parent: unknown, { id }: { id: string }, context: ServerContext) => {
            return await fetchOrderById(id, context)
        },
        getAllOrders: async (_parent: unknown, { }, context: ServerContext) => {
            return await fetchAllOrders(context)
        },
        getOrdersStatistics: async (_parent: unknown, { }, context: ServerContext) => {
            return await fetchOrdersStatistics(context)
        },
        getOrderByCustomerId: async (_parent: unknown, { id }: { id: string }, context: ServerContext) => {
            return await fetchOrderByCustomerId(id, context)
        },
        getOrderStatisticsByCustomerId: async (_parent: unknown, { id }: { id: string }, context: ServerContext) => {
            return await fetchOrdersStatisticsByCustomerId(id, context)
        }
    }
}
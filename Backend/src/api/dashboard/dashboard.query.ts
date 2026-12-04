import { InitNeedAttentionResult } from "../../schema/dashboard/dashboard.type.js";
import { ServerContext } from "../../type/admin-users/basic.js";
import { fetchDashboardNeedAttention, fetchDashboardStatistics, fetchOrder } from "../../utils/dashboard.js";

export const DashboardQueryResolvers = {
    Query: {
        InitDashboardStatistics: async (_parent: unknown, { }, context: ServerContext) => {
            return fetchDashboardStatistics(context)
        },
        InitOrder: async (_parent: unknown, { }, context: ServerContext) => {
            return fetchOrder(context)
        },
        InitNeedAttentionList: async (_parent: unknown, { }, context: ServerContext) => {
            return fetchDashboardNeedAttention(context)
        }   
    }
}
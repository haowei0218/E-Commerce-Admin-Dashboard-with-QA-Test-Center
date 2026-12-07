import { InitNeedAttentionResult } from "../../schema/dashboard/dashboard.type.js";
import { ServerContext } from "../../type/admin-users/basic.js";
import { DashboardParams } from "../../type/dashboard/basic.js";
import { fetchDashboardNeedAttention, fetchDashboardStatistics, fetchOrder } from "../../utils/dashboard.js";

export const DashboardQueryResolvers = {
    Query: {
        InitDashboardStatistics: async (_parent: unknown, { input }: { input: DashboardParams }, context: ServerContext) => {
            return fetchDashboardStatistics(input, context)
        },
        InitOrder: async (_parent: unknown, { input }: { input: DashboardParams }, context: ServerContext) => {
            return fetchOrder(input, context)
        },
        InitNeedAttentionList: async (_parent: unknown, { input }: { input: DashboardParams }, context: ServerContext) => {
            return fetchDashboardNeedAttention(input, context)
        }
    }
}
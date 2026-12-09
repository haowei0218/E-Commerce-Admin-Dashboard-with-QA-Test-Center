import { filterProductPayload } from "../../type/products/basic.js";
import { ServerContext } from "../../type/admin-users/basic.js";
import { fetchProductById, fetchProducts, fetchProductsStatistics } from "../../utils/products.js";
import { OverViewPayload } from "../../type/reports/basic.js";
import { fetchDailyRevenue, fetchOrderPerformance, fetchOverViewKPI, fetchReportOrderStatusSummary, fetchReportsTopProducts, fetchSalesOverViewKPI } from "../../utils/reports.js";
export const ReportQueryResolvers = {
    Query: {
        getReportOverView: async (_parent: unknown, { input }: { input: OverViewPayload }, context: ServerContext) => {
            return fetchOverViewKPI(input, context)
        },
        getReportOrderStatusSummary: async (_parent: unknown, { input }: { input: OverViewPayload }, context: ServerContext) => {
            return fetchReportOrderStatusSummary(input, context)
        },
        getReportTopProducts: async (_parent: unknown, { input }: { input: OverViewPayload }, context: ServerContext) => {
            return fetchReportsTopProducts(input, context)
        },
        getReportDailyRevenue: async (_parent: unknown, { input }: { input: OverViewPayload }, context: ServerContext) => {
            return fetchDailyRevenue(input, context)
        },
        getSalesOverView: async (_parent: unknown, { input }: { input: OverViewPayload }, context: ServerContext) => {
            return fetchSalesOverViewKPI(input, context)
        },
        getOrderPerformance: async (_parent: unknown, { input }: { input: OverViewPayload }, context: ServerContext) => {
            return fetchOrderPerformance(input, context)
        }

    }
}
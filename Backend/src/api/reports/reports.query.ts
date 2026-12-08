import { filterProductPayload } from "../../type/products/basic.js";
import { ServerContext } from "../../type/admin-users/basic.js";
import { fetchProductById, fetchProducts, fetchProductsStatistics } from "../../utils/products.js";
import { OverViewPayload } from "../../type/reports/basic.js";
import { fetchOverViewKPI } from "../../utils/reports.js";
export const ReportQueryResolvers = {
    Query: {
        getReportOverView: async (_parent: unknown, { input }: { input: OverViewPayload }, context: ServerContext) => {
            return fetchOverViewKPI(input, context)
        }
    }
}
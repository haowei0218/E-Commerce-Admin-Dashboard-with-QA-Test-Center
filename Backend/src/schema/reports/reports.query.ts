import { gql } from "graphql-tag";
import { OverViewResponse, OverViewPayload, ReportOrderStatusSummaryResponse, ReportsTopProductsResposne, ReportsDailyRevenueResponse, SalesOverViewResponse,OrderPerformanceResponse } from "./reports.type.js";
export const ReportsQuery = gql`
    ${OverViewResponse}
    ${OverViewPayload}
    ${ReportOrderStatusSummaryResponse}
    ${ReportsTopProductsResposne}
    ${ReportsDailyRevenueResponse}
    ${SalesOverViewResponse}
    ${OrderPerformanceResponse}
    type Query {
        getReportOverView(input:OverViewPayload):OverViewResponse
        getReportOrderStatusSummary(input:OverViewPayload):ReportOrderStatusSummaryResponse
        getReportTopProducts(input:OverViewPayload):ReportsTopProductsResposne
        getReportDailyRevenue(input:OverViewPayload):ReportsDailyRevenueResponse
        getSalesOverView(input:OverViewPayload):SalesOverViewResponse
        getOrderPerformance(input:OverViewPayload):OrderPerformanceResponse
    }
`
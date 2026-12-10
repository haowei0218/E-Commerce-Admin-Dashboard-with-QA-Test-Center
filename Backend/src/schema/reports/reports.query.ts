import { gql } from "graphql-tag";
import { OverViewResponse, OverViewPayload, ReportOrderStatusSummaryResponse, ReportsTopProductsResposne, ReportsDailyRevenueResponse, SalesOverViewResponse, OrderPerformanceResponse, ProductPerformanceViewKPIResponse, ProductPerformanceComparsionResponse,ProductPerformanceResponse } from "./reports.type.js";
export const ReportsQuery = gql`
    ${OverViewResponse}
    ${OverViewPayload}
    ${ReportOrderStatusSummaryResponse}
    ${ReportsTopProductsResposne}
    ${ReportsDailyRevenueResponse}
    ${SalesOverViewResponse}
    ${OrderPerformanceResponse}
    ${ProductPerformanceViewKPIResponse}
    ${ProductPerformanceComparsionResponse}
    ${ProductPerformanceResponse}
    type Query {
        getReportsOverView(input:OverViewPayload):OverViewResponse
        getReportsOrderStatusSummary(input:OverViewPayload):ReportOrderStatusSummaryResponse
        getReportsTopProducts(input:OverViewPayload):ReportsTopProductsResposne
        getReportsDailyRevenue(input:OverViewPayload):ReportsDailyRevenueResponse
        getReportsSalesOverView(input:OverViewPayload):SalesOverViewResponse
        getReportsOrderPerformance(input:OverViewPayload):OrderPerformanceResponse
        getReportsProductPerformanceOverView(input:OverViewPayload):ProductPerformanceViewKPIResponse
        getReportsProductPerformanceComparsion(input:OverViewPayload):ProductPerformanceComparsionResponse
        getReportsProductPerformance(input:OverViewPayload):ProductPerformanceResponse
    }
`
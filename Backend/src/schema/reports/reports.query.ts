import { gql } from "graphql-tag";
import { OverViewResponse, OverViewPayload, ReportOrderStatusSummaryResponse, ReportsTopProductsResposne, ReportsDailyRevenueResponse, SalesOverViewResponse, OrderPerformanceResponse, ProductPerformanceViewKPIResponse, ProductPerformanceComparsionResponse, ProductPerformanceResponse, ReportsCustomersOverViewResponse, ReportsCustomerSegmentationResponse, ReportsCustomersAnalyzeConsumptionFrequencyResponse, ReportsConsumptionLevelTopCustomerResponse, ReportsCustomersConversionRateResponse, ReportsDailyRevenuePayload } from "./reports.type.js";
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
    ${ReportsCustomersOverViewResponse}
    ${ReportsCustomerSegmentationResponse}
    ${ReportsCustomersAnalyzeConsumptionFrequencyResponse}
    ${ReportsConsumptionLevelTopCustomerResponse}
    ${ReportsCustomersConversionRateResponse}
    ${ReportsDailyRevenuePayload}
    type Query {
        getReportsOverView(input:OverViewPayload):OverViewResponse
        getReportsOrderStatusSummary(input:OverViewPayload):ReportOrderStatusSummaryResponse
        getReportsTopProducts(input:OverViewPayload):ReportsTopProductsResposne
        getReportsDailyRevenue(input:ReportsDailyRevenuePayload):ReportsDailyRevenueResponse
        getReportsSalesOverView(input:OverViewPayload):SalesOverViewResponse
        getReportsOrderPerformance(input:OverViewPayload):OrderPerformanceResponse
        getReportsProductPerformanceOverView(input:OverViewPayload):ProductPerformanceViewKPIResponse
        getReportsProductPerformanceComparsion(input:OverViewPayload):ProductPerformanceComparsionResponse
        getReportsProductPerformance(input:ReportsDailyRevenuePayload):ProductPerformanceResponse
        getReportsCustomersOverView(input:OverViewPayload):ReportsCustomersOverViewResponse
        getReportsCustomerSegmentation(input:OverViewPayload):ReportsCustomerSegmentationResponse
        getReportsCustomersAnalyzeConsumptionFrequency(input:OverViewPayload):ReportsCustomersAnalyzeConsumptionFrequencyResponse
        getReportsConsumptionLevelTopCustomers(input:OverViewPayload):ReportsConsumptionLevelTopCustomerResponse
        getReportsCustomersConversionRate(input:OverViewPayload):ReportsCustomersConversionRateResponse
    }
`
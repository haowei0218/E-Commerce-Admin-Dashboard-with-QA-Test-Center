import { OverViewPayload } from "@/type/reports/basic";
import { Response } from "@/type/api.response.type";
import { fetchAPI } from "./api-hook";
import { apiUrl } from "./utils";
import { GET_ORDERS_PERFORMANCE, GET_REPORT_SALES_OVERVIEW, GET_REPORTS_DAILY_REVENUE, GET_REPORTS_OVERVIEW, GET_REPORTS_TOP_PRODUCTS, GET_REPROTS_ORDER_STATUS_SUMMARY } from "@/graphql/reports";


export async function fetchReportsOverView(payload: OverViewPayload): Promise<Response['GetReportsOverView']> {
    const result = await fetchAPI<'GetReportsOverView'>(apiUrl, GET_REPORTS_OVERVIEW, { input: payload })
    return result
}

export async function fetchReportsOrderStatusSummary(payload: OverViewPayload): Promise<Response['GetReportsOrderStatusSummary']> {
    const result = await fetchAPI<'GetReportsOrderStatusSummary'>(apiUrl, GET_REPROTS_ORDER_STATUS_SUMMARY, { input: payload })
    return result
}

export async function fetchReportsTopProducts(payload: OverViewPayload): Promise<Response['GetReportsTopProducts']> {
    const result = await fetchAPI<'GetReportsTopProducts'>(apiUrl, GET_REPORTS_TOP_PRODUCTS, { input: payload })
    return result
}

export async function fetchReportsDailyRevenue(payload: OverViewPayload): Promise<Response['GetReportsDailyRevenue']> {
    const result = await fetchAPI<'GetReportsDailyRevenue'>(apiUrl, GET_REPORTS_DAILY_REVENUE, { input: payload })
    return result
}

export async function fetchReportsSalesOverView(payload: OverViewPayload): Promise<Response['GetReportsSalesOverView']> {
    const result = await fetchAPI<'GetReportsSalesOverView'>(apiUrl, GET_REPORT_SALES_OVERVIEW, { input: payload })
    return result
}

export async function fetchOrderPerformance(payload: OverViewPayload): Promise<Response['GetOrdersPerformance']> {
    const result = await fetchAPI<'GetOrdersPerformance'>(apiUrl, GET_ORDERS_PERFORMANCE, { input: payload })
    return result
}
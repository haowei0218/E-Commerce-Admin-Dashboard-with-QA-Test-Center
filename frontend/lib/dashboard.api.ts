import { Response } from "@/type/api.response.type";
import { fetchAPI } from "./api-hook";
import { apiUrl } from "./utils";
import { GET_DASHBOARD_ATTENTION, GET_DASHBOARD_STATISTICS, GET_ORDERS_WITH_DASHBOARD } from "@/graphql/dashboard";
import { DashboardStatisticsPayload, fetchDashboardStatisticsResponse } from "@/type/dashboard/basic";

export async function getDashboardStatistics(payload: DashboardStatisticsPayload): Promise<Response['GetDaahboardStatistics']> {
    const result = await fetchAPI<'GetDaahboardStatistics'>(apiUrl, GET_DASHBOARD_STATISTICS, { input: payload })
    return result

}

export async function getDashboardAttention(payload: DashboardStatisticsPayload): Promise<Response['GetDashboardNeedAttention']> {
    const result = await fetchAPI<'GetDashboardNeedAttention'>(apiUrl, GET_DASHBOARD_ATTENTION, { input: payload })
    return result

}


export async function getOrderWithDashboard(payload: DashboardStatisticsPayload): Promise<Response['GetOrderWithDashboard']> {
    const result = await fetchAPI<'GetOrderWithDashboard'>(apiUrl, GET_ORDERS_WITH_DASHBOARD, { input: payload })
    return result
}
import { Response } from "@/type/api.response.type";
import { fetchAPI } from "./api-hook";
import { apiUrl } from "./utils";
import { GET_DASHBOARD_ATTENTION, GET_DASHBOARD_STATISTICS, GET_ORDERS_WITH_DASHBOARD } from "@/graphql/dashboard";
import { fetchDashboardStatisticsResponse } from "@/type/dashboard/basic";

export async function getDashboardStatistics(): Promise<Response['GetDaahboardStatistics']> {
    const result = await fetchAPI<'GetDaahboardStatistics'>(apiUrl, GET_DASHBOARD_STATISTICS, {})
    return result

}

export async function getDashboardAttention(): Promise<Response['GetDashboardNeedAttention']> {
    const result = await fetchAPI<'GetDashboardNeedAttention'>(apiUrl, GET_DASHBOARD_ATTENTION, {})
    return result

}


export async function getOrderWithDashboard(): Promise<Response['GetOrderWithDashboard']> {
    const result = await fetchAPI<'GetOrderWithDashboard'>(apiUrl, GET_ORDERS_WITH_DASHBOARD, {})
    return result
}
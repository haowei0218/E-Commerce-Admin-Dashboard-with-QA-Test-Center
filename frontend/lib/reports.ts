import {
  OverViewPayload,
  ReportsDailyRevenuePayload,
} from "@/type/reports/basic";
import { Response } from "@/type/api.response.type";
import { fetchAPI } from "./api-hook";
import { apiUrl } from "./utils";
import {
  GET_CONSUMPTION_LEVEL_TOP_CUSTOMER,
  GET_ORDERS_PERFORMANCE,
  GET_REPORT_SALES_OVERVIEW,
  GET_REPORTS_CUSTOMER_CONVERSION_RATE,
  GET_REPORTS_CUSTOMERS_ANALYZE,
  GET_REPORTS_CUSTOMERS_OVERVIEW,
  GET_REPORTS_CUSTOMERS_SEGMENTATION,
  GET_REPORTS_DAILY_REVENUE,
  GET_REPORTS_OVERVIEW,
  GET_REPORTS_PRODUCTS_OVERVIEW,
  GET_REPORTS_PRODUCTS_PERFORMANCE,
  GET_REPORTS_PRODUCTS_PERFORMANCE_COMPARSION,
  GET_REPORTS_TOP_PRODUCTS,
  GET_REPROTS_ORDER_STATUS_SUMMARY,
} from "@/graphql/reports";

export async function fetchReportsOverView(
  payload: OverViewPayload,
): Promise<Response["GetReportsOverView"]> {
  const result = await fetchAPI<"GetReportsOverView">(
    apiUrl,
    GET_REPORTS_OVERVIEW,
    { input: payload },
  );
  return result;
}

export async function fetchReportsOrderStatusSummary(
  payload: OverViewPayload,
): Promise<Response["GetReportsOrderStatusSummary"]> {
  const result = await fetchAPI<"GetReportsOrderStatusSummary">(
    apiUrl,
    GET_REPROTS_ORDER_STATUS_SUMMARY,
    { input: payload },
  );
  return result;
}

export async function fetchReportsTopProducts(
  payload: OverViewPayload,
): Promise<Response["GetReportsTopProducts"]> {
  const result = await fetchAPI<"GetReportsTopProducts">(
    apiUrl,
    GET_REPORTS_TOP_PRODUCTS,
    { input: payload },
  );
  return result;
}

export async function fetchReportsDailyRevenue(
  payload: ReportsDailyRevenuePayload,
): Promise<Response["GetReportsDailyRevenue"]> {
  const result = await fetchAPI<"GetReportsDailyRevenue">(
    apiUrl,
    GET_REPORTS_DAILY_REVENUE,
    { input: payload },
  );
  return result;
}

export async function fetchReportsSalesOverView(
  payload: OverViewPayload,
): Promise<Response["GetReportsSalesOverView"]> {
  const result = await fetchAPI<"GetReportsSalesOverView">(
    apiUrl,
    GET_REPORT_SALES_OVERVIEW,
    { input: payload },
  );
  return result;
}

export async function fetchOrderPerformance(
  payload: OverViewPayload,
): Promise<Response["GetOrdersPerformance"]> {
  const result = await fetchAPI<"GetOrdersPerformance">(
    apiUrl,
    GET_ORDERS_PERFORMANCE,
    { input: payload },
  );
  return result;
}

export async function fetchReportsCustomersOverview(
  payload: OverViewPayload,
): Promise<Response["GetReportsCustomersOverView"]> {
  const result = await fetchAPI<"GetReportsCustomersOverView">(
    apiUrl,
    GET_REPORTS_CUSTOMERS_OVERVIEW,
    { input: payload },
  );
  return result;
}

export async function fetchReportsCustomerSegmentation(
  payload: OverViewPayload,
): Promise<Response["GetReportsCustomerSegmentation"]> {
  const result = await fetchAPI<"GetReportsCustomerSegmentation">(
    apiUrl,
    GET_REPORTS_CUSTOMERS_SEGMENTATION,
    { input: payload },
  );
  return result;
}

export async function fetchReportsCustomersAnalyze(
  payload: OverViewPayload,
): Promise<Response["GetReportsCustomersAnalyze"]> {
  const result = await fetchAPI<"GetReportsCustomersAnalyze">(
    apiUrl,
    GET_REPORTS_CUSTOMERS_ANALYZE,
    { input: payload },
  );
  return result;
}

export async function fetchConsumptionLevelTopCustomers(
  payload: OverViewPayload,
): Promise<Response["GetConsumptionLevelTopCustomer"]> {
  const result = await fetchAPI<"GetConsumptionLevelTopCustomer">(
    apiUrl,
    GET_CONSUMPTION_LEVEL_TOP_CUSTOMER,
    { input: payload },
  );
  return result;
}

export async function fetchReportsCustomersConversionRate(
  payload: OverViewPayload,
): Promise<Response["GetReportsConversionRate"]> {
  const result = await fetchAPI<"GetReportsConversionRate">(
    apiUrl,
    GET_REPORTS_CUSTOMER_CONVERSION_RATE,
    { input: payload },
  );
  return result;
}

export async function fetchReportsProductsOverview(
  payload: OverViewPayload,
): Promise<Response["GetReportsProductsOverView"]> {
  const result = await fetchAPI<"GetReportsProductsOverView">(
    apiUrl,
    GET_REPORTS_PRODUCTS_OVERVIEW,
    { input: payload },
  );
  return result;
}

export async function fetchReportsProductsPerformanceComparsion(
  payload: OverViewPayload,
): Promise<Response["GetReportsProductsPerformanceComparsion"]> {
  const result = await fetchAPI<"GetReportsProductsPerformanceComparsion">(
    apiUrl,
    GET_REPORTS_PRODUCTS_PERFORMANCE_COMPARSION,
    { input: payload },
  );
  return result;
}

export async function fetchReportsProductsPerformance(
  payload: ReportsDailyRevenuePayload,
): Promise<Response["GetReportsProductsPerformance"]> {
  const result = await fetchAPI<"GetReportsProductsPerformance">(
    apiUrl,
    GET_REPORTS_PRODUCTS_PERFORMANCE,
    { input: payload },
  );
  return result;
}

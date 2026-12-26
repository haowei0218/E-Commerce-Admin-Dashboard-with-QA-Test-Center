import { filterProductPayload } from "../../type/products/basic.js";
import { ServerContext } from "../../type/admin-users/basic.js";
import {
  fetchProductById,
  fetchProducts,
  fetchProductsStatistics,
} from "../../utils/products.js";
import {
  OverViewPayload,
  ReportsDailyRevenuePayload,
} from "../../type/reports/basic.js";
import {
  fetchDailyRevenue,
  fetchOrderPerformance,
  fetchOverViewKPI,
  fetchProductPerformance,
  fetchProductPerformanceComparsion,
  fetchReportOrderStatusSummary,
  fetchReportsTopProducts,
  fetchSalesOverViewKPI,
  fetProductPerformanceViewKPI,
  fetchReportsCustomersOverviewKPI,
  fetchReportsCustomersSegmentation,
  fetchReportsCustomersAnalyzeConsumptionFrequency,
  fetchConsumptionLevelTopCustomers,
  fetchReportCustomersConversionRate,
} from "../../utils/reports.js";
export const ReportQueryResolvers = {
  Query: {
    getReportsOverView: async (
      _parent: unknown,
      { input }: { input: OverViewPayload },
      context: ServerContext,
    ) => {
      return fetchOverViewKPI(input, context);
    },
    getReportsOrderStatusSummary: async (
      _parent: unknown,
      { input }: { input: OverViewPayload },
      context: ServerContext,
    ) => {
      return fetchReportOrderStatusSummary(input, context);
    },
    getReportsTopProducts: async (
      _parent: unknown,
      { input }: { input: OverViewPayload },
      context: ServerContext,
    ) => {
      return fetchReportsTopProducts(input, context);
    },
    getReportsDailyRevenue: async (
      _parent: unknown,
      { input }: { input: ReportsDailyRevenuePayload },
      context: ServerContext,
    ) => {
      return fetchDailyRevenue(input, context);
    },
    getReportsSalesOverView: async (
      _parent: unknown,
      { input }: { input: OverViewPayload },
      context: ServerContext,
    ) => {
      return fetchSalesOverViewKPI(input, context);
    },
    getReportsOrderPerformance: async (
      _parent: unknown,
      { input }: { input: OverViewPayload },
      context: ServerContext,
    ) => {
      return fetchOrderPerformance(input, context);
    },
    getReportsProductPerformanceOverView: async (
      _parent: unknown,
      { input }: { input: OverViewPayload },
      context: ServerContext,
    ) => {
      return fetProductPerformanceViewKPI(input, context);
    },
    getReportsProductPerformanceComparsion: async (
      _parent: unknown,
      { input }: { input: OverViewPayload },
      context: ServerContext,
    ) => {
      return fetchProductPerformanceComparsion(input, context);
    },
    getReportsProductPerformance: async (
      _parent: unknown,
      { input }: { input: ReportsDailyRevenuePayload },
      context: ServerContext,
    ) => {
      return fetchProductPerformance(input, context);
    },
    getReportsCustomersOverView: async (
      _parent: unknown,
      { input }: { input: OverViewPayload },
      context: ServerContext,
    ) => {
      return fetchReportsCustomersOverviewKPI(input, context);
    },
    getReportsCustomerSegmentation: async (
      _parent: unknown,
      { input }: { input: OverViewPayload },
      context: ServerContext,
    ) => {
      return fetchReportsCustomersSegmentation(input, context);
    },
    getReportsCustomersAnalyzeConsumptionFrequency: async (
      _parent: unknown,
      { input }: { input: OverViewPayload },
      context: ServerContext,
    ) => {
      return fetchReportsCustomersAnalyzeConsumptionFrequency(input, context);
    },
    getReportsConsumptionLevelTopCustomers: async (
      _parent: unknown,
      { input }: { input: OverViewPayload },
      context: ServerContext,
    ) => {
      return fetchConsumptionLevelTopCustomers(input, context);
    },
    getReportsCustomersConversionRate: async (
      _parent: unknown,
      { input }: { input: OverViewPayload },
      context: ServerContext,
    ) => {
      return fetchReportCustomersConversionRate(input, context);
    },
  },
};

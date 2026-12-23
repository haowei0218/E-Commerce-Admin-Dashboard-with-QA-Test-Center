import {
  UserLoginResponse,
  GetUsersResponse,
  AdminUserLogoutResponse,
  GetAdminUserByPropertiesResponse,
  CreateAdminUserResponse,
  GetAdminUserByIdResponse,
  UpdateMyProfileResponse,
  ChangePasswordResponse,
  SetAdminUserRoleResponse,
  SetAdminUserActiveResponse,
  SetAdminUserInactiveResponse,
  GetAdminUserTimeLineResponse,
  GetAdminUserStatisticsResponse,
} from "./admin-users/adminUser.type";
import { orderEventResponse } from "./order-event/base.type";
import {
  getAllOrdersResponse,
  getOrdersResponse,
  getOrderByIdResponse,
  updateOrderStatusResponse,
  updatePaymentStatusResponse,
  updateShippingStatusResponse,
  updateOrderNoteResponse,
  GetOrdersStatisticsResponse,
  GetOrderByCustomerIdResponse,
  GetOrdersStatisticsByCustomerId,
} from "./orders/base.type";
import {
  productResponse,
  getProductsResponse,
  createImageUrlToken,
  updateProductDetailsResponse,
  getProductByIdResponse,
  updateProductStatusResponse,
  getProductsStatisticsResponse,
} from "./products/products.base";
import { activityLogResponse } from "./acitve-log/activitylog.base";
import {
  fetchCustomerPayload,
  fetchCustomersResponse,
  fetchCustomersStatisticsResponse,
  fetchCustomerByIdResponse,
} from "./customers/basic.type";
import {
  fetchDashboardNeedAttentionResponse,
  fetchDashboardStatisticsResponse,
  fetchOrderWithDashboardResponse,
} from "./dashboard/basic";
import {
  OverViewResponse,
  fetchReportsOrderStatusSummaryResponse,
  fetchReportTopProductResponse,
  fetchReportDailyRevenueResponse,
  fetchReportsSalesOverViewResponse,
  fetchOrdersPerformanceResponse,
  fetchReportsCustomersOverviewRespones,
  fetchReportsCustomersSegmentationResponse,
  fetchReportsCustomersAnalyzeResponse,
  fetchConsumptionLevelTopCustomersResponse,
  fetchReportsCustomersConversionRateResponse,
  fetchReportsProductsOverviewResponse,
  fetchReportsProductsPerformanceComparsionResponse,
  fetchReportsProductPerformanceResponse
} from "./reports/basic";
export type Response = {
  UserLogin: UserLoginResponse;
  GetUsers: GetUsersResponse;
  AdminUserLogout: AdminUserLogoutResponse;
  GetAdminUserByProperties: GetAdminUserByPropertiesResponse;
  CreateAdminUser: CreateAdminUserResponse;
  GetAdminUserById: GetAdminUserByIdResponse;
  UpdateMyProfile: UpdateMyProfileResponse;
  ChangePassword: ChangePasswordResponse;
  SetAdminUserRole: SetAdminUserRoleResponse;
  SetAdminUserActive: SetAdminUserActiveResponse;
  SetAdminUserInactive: SetAdminUserInactiveResponse;
  GetAllOrders: getAllOrdersResponse;
  GetOrders: getOrdersResponse;
  GetOrderById: getOrderByIdResponse;
  UpdateOrderStatus: updateOrderStatusResponse;
  UpdatePaymentStatus: updatePaymentStatusResponse;
  UpdateShippingStatus: updateShippingStatusResponse;
  UpdateOrderNote: updateOrderNoteResponse;
  GetOrderEvent: orderEventResponse;
  GetProducts: getProductsResponse;
  CreateProduct: productResponse;
  UpdateProductDetails: updateProductDetailsResponse;
  UpdateProductStatus: updateProductStatusResponse;
  GetProductById: getProductByIdResponse;
  GetImageToken: createImageUrlToken;
  GetActiveLog: activityLogResponse;
  GetAdminUserTimeLine: GetAdminUserTimeLineResponse;
  GetAdminUserStatistics: GetAdminUserStatisticsResponse;
  GetOrdersStatistics: GetOrdersStatisticsResponse;
  GetOrdersByCustomerId: GetOrderByCustomerIdResponse;
  GetProductsStatistics: getProductsStatisticsResponse;
  GetCustomers: fetchCustomersResponse;
  GetCustomersStatistics: fetchCustomersStatisticsResponse;
  GetCustomerById: fetchCustomerByIdResponse;
  GetOrdersStatisticsByCustomerId: GetOrdersStatisticsByCustomerId;
  GetDaahboardStatistics: fetchDashboardStatisticsResponse;
  GetDashboardNeedAttention: fetchDashboardNeedAttentionResponse;
  GetOrderWithDashboard: fetchOrderWithDashboardResponse;
  GetReportsOverView: OverViewResponse;
  GetReportsOrderStatusSummary: fetchReportsOrderStatusSummaryResponse;
  GetReportsTopProducts: fetchReportTopProductResponse;
  GetReportsDailyRevenue: fetchReportDailyRevenueResponse;
  GetReportsSalesOverView: fetchReportsSalesOverViewResponse;
  GetOrdersPerformance: fetchOrdersPerformanceResponse;
  GetReportsCustomersOverView: fetchReportsCustomersOverviewRespones;
  GetReportsCustomerSegmentation: fetchReportsCustomersSegmentationResponse;
  GetReportsCustomersAnalyze: fetchReportsCustomersAnalyzeResponse;
  GetConsumptionLevelTopCustomer: fetchConsumptionLevelTopCustomersResponse;
  GetReportsConversionRate: fetchReportsCustomersConversionRateResponse;
  GetReportsProductsOverView: fetchReportsProductsOverviewResponse;
  GetReportsProductsPerformanceComparsion: fetchReportsProductsPerformanceComparsionResponse;
  GetReportsProductsPerformance:fetchReportsProductPerformanceResponse
};

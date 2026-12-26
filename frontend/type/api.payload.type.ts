import {
  adminUserProfile,
  CreateAdminUserPayload,
  GetAdminUserByPropertiesPayload,
  UserLoginPayload,
} from "./admin-users/adminUser.type";
import { fetchCustomerPayload } from "./customers/basic.type";
import { DashboardStatisticsPayload } from "./dashboard/basic";
import {
  orderFilterPayload,
  updateOrderNotePayload,
  updateOrderStatusPayload,
  updatePaymentStatusPayload,
  updateShippingStatusPayload,
} from "./orders/base.type";
import {
  filterProductPayload,
  productPayload,
  updateProductDetailsPayload,
  updateProductStatusPayload,
} from "./products/products.base";
import { OverViewPayload, ReportsDailyRevenuePayload } from "./reports/basic";

export type APIPayload = {
  UserLogin: UserLoginPayload;
  GetUsers: null;
  AdminUserLogout: null;
  GetAdminUserByProperties: GetAdminUserByPropertiesPayload;
  CreateAdminUser: { input: CreateAdminUserPayload };
  GetAdminUserById: { userId: string };
  UpdateMyProfile: Pick<adminUserProfile, "email" | "name"> & {
    updateMyProfileId: string;
  };
  ChangePassword: { changePasswordId: string; newPassword: string };
  SetAdminUserRole: { setAdminUserRoleId: string; roleId: number };
  SetAdminUserActive: { setAdminUserActiveId: string; status: string };
  SetAdminUserInactive: { setAdminUserInactiveId: string; status: string };
  GetAllOrders: null;
  GetOrders: { input: orderFilterPayload };
  GetOrderById: { orderId: string };
  UpdateOrderStatus: { input: updateOrderStatusPayload };
  UpdatePaymentStatus: { input: updatePaymentStatusPayload };
  UpdateShippingStatus: { input: updateShippingStatusPayload };
  UpdateOrderNote: { input: updateOrderNotePayload };
  GetOrderEvent: { orderId: string };
  GetProducts: { input: filterProductPayload };
  CreateProduct: { input: productPayload };
  GetProductById: { productId: string };
  UpdateProductDetails: { input: updateProductDetailsPayload };
  UpdateProductStatus: { input: updateProductStatusPayload };
  GetImageToken: { fileName: string; contentType: string };
  GetActiveLog: { userId: string };
  GetAdminUserTimeLine: { userId: string };
  GetAdminUserStatistics: {};
  GetOrdersStatistics: {};
  GetProductsStatistics: {};
  GetCustomers: { input: fetchCustomerPayload };
  GetCustomersStatistics: {};
  GetCustomerById: { id: string };
  GetOrdersByCustomerId: { id: string };
  GetOrdersStatisticsByCustomerId: { id: string };
  GetDaahboardStatistics: { input: DashboardStatisticsPayload };
  GetDashboardNeedAttention: { input: DashboardStatisticsPayload };
  GetOrderWithDashboard: { input: DashboardStatisticsPayload };
  GetReportsOverView: { input: OverViewPayload };
  GetReportsOrderStatusSummary: { input: OverViewPayload };
  GetReportsTopProducts: { input: OverViewPayload };
  GetReportsDailyRevenue: { input: ReportsDailyRevenuePayload };
  GetReportsSalesOverView: { input: OverViewPayload };
  GetOrdersPerformance: { input: OverViewPayload };
  GetReportsCustomersOverView: { input: OverViewPayload };
  GetReportsCustomerSegmentation: { input: OverViewPayload };
  GetReportsCustomersAnalyze: { input: OverViewPayload };
  GetConsumptionLevelTopCustomer: { input: OverViewPayload };
  GetReportsConversionRate: { input: OverViewPayload };
  GetReportsProductsOverView: { input: OverViewPayload };
  GetReportsProductsPerformanceComparsion: { input: OverViewPayload };
  GetReportsProductsPerformance:{input:ReportsDailyRevenuePayload}
};

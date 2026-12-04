export const Roles = [
  { value: "6", optionName: '工程師' },
  { value: "5", optionName: '測試人員' },
  { value: "4", optionName: '唯讀帳號' },
  { value: "3", optionName: '客服/營運人員' },
  { value: "2", optionName: '營運主管' },
  { value: "1", optionName: '管理員' },
  { value: "All", optionName: 'All' },
]

export const Status = [
  {
    value: 'Active',
    optionName: 'Active',
  },
  {
    value: 'Inactive',
    optionName: 'Inactive',
  },
  {
    value: 'All',
    optionName: 'All',
  },
]

export const orderStatusList = [
  {
    value: 'pending',
    optionName: '待處理'
  },
  {
    value: 'processing',
    optionName: '訂單處理中'
  },
  {
    value: 'completed',
    optionName: '訂單完成'
  },
  {
    value: 'cancelled',
    optionName: '訂單取消'
  },
  {
    value: 'all',
    optionName: '全部'
  }
]

export const paymentStatusList = [
  {
    value: 'unpaid',
    optionName: '未付款'
  },
  {
    value: 'paid',
    optionName: '已付款'
  },
  {
    value: 'failed',
    optionName: '付款失敗'
  },
  {
    value: 'refunded',
    optionName: '已退款'
  },
  {
    value: 'all',
    optionName: '全部'
  }
]

export const shippingStatusList = [
  {
    value: 'pending',
    optionName: "等待出貨中"
  },
  {
    value: 'preparing',
    optionName: "出貨準備中"
  },
  {
    value: 'shipped',
    optionName: "已出貨"
  },
  {
    value: "delivered",
    optionName: "已送達"
  },
  {
    value: "return",
    optionName: "退貨"
  },
  {
    value: 'all',
    optionName: '全部'
  }
]

export const usersTableHeaders = [
  {
    headerName: 'User ID',
    style: "w-60"
  },
  {
    headerName: 'Email',
    style: "w-60"
  },
  {
    headerName: 'Role',
    style: "w-40"
  },
  {
    headerName: 'Status',
    style: "w-30"
  },
  {
    headerName: 'Created At',
    style: "w-50"
  },
  {
    headerName: 'Updated At',
    style: "w-50"
  },
  {
    headerName: 'Last Login At',
    style: "w-40"
  },
  {
    headerName: 'Actions',
    style: "w-10"
  }
]

export const ordersTableHeaders = [
  {
    headerName: 'Order ID',
    style: "w-80"
  },
  {
    headerName: 'Order Number',
    style: "w-45"
  },
  {
    headerName: 'Customer ID',
    style: "w-60"
  },
  {
    headerName: 'Total Amount',
    style: "w-40"
  },
  {
    headerName: "Order Status",
    style: 'w-30'
  },
  {
    headerName: "Payment Status",
    style: 'w-30'
  },
  {
    headerName: "Shipping Status",
    style: 'w-50'
  },
  {
    headerName: 'Payment Method',
    style: 'w-50'
  },
  {
    headerName: 'Action',
    style: 'w-40'
  },
]

export const productStatusList = [
  {
    value: 'draft',
    optionName: '草稿'
  },
  {
    value: 'published',
    optionName: '已上架'
  },
  {
    value: 'unpublished',
    optionName: '尚未上架'
  },
  {
    value: 'archived',
    optionName: '下架'
  },
  {
    value: 'all',
    optionName: '全部'
  }
]

export const productsTableHeaders = [

  {
    headerName: 'Name',
    style: 'w-70'
  },
  {
    headerName: 'Sku',
    style: 'w-60'
  },
  {
    headerName: 'Price',
    style: 'w-40'
  },
  {
    headerName: 'Stock Quantity',
    style: 'w-45'
  },
  {
    headerName: 'Status',
    style: 'w-40'
  },
  {
    headerName: 'Created At',
    style: 'w-50'
  },
  {
    headerName: 'Updated At',
    style: 'w-55'
  },
  {
    headerName: 'Actions',
    style: 'w-30'
  }
]

export const CustomersStatusList = [
  {
    value: 'Active',
    optionName: 'Active'
  },
  {
    value: 'Inactive',
    optionName: 'Inactive'
  },
  {
    value: 'All',
    optionName: 'All'
  },
]

export const customersTableHeaders = [
  {
    headerName: "id",
    style: 'w-30'
  },
  {
    headerName: "name",
    style: 'w-50'
  },
  {
    headerName: "email",
    style: 'w-40'
  },
  {
    headerName: "phone",
    style: 'w-20'
  },
  {
    headerName: "status",
    style: 'w-20'
  },
  {
    headerName: "CreatedAt",
    style: 'w-40'
  },
  {
    headerName: "UpdatedAt",
    style: 'w-40'
  },
  {
    headerName: "Action",
    style: 'w-20'
  }
]


export const dashboardRecentOrderList = [
  {
    headerName: 'Order ID',
    style: 'w-10'
  },
  {
    headerName: 'Customer name',
    style: 'w-15'
  },
  {
    headerName: 'Amount',
    style: 'w-20'
  },
  {
    headerName: 'Status',
    style: 'w-20'
  },

  {
    headerName: "CreatedAt",
    style: 'w-15'
  },

]
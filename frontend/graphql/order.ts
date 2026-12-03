export const GET_ALL_ORDERS = /* GraphQL */`
query GetAllOrders {
  getAllOrders {
    all {
      id
      order_number
      customer_id
      shipping_fee
      total_amount
      order_status
      payment_status
      shipping_status
      recipient_name
      recipient_phone
      shipping_city
      shipping_district
      shipping_address
      shipping_zip_code
      note
      paid_at
      completed_at
      cancelled_at
      cancel_reason
      created_at
      updated_at
      payment_method
      order_items {
        id
        order_id
        product_id
        sku
        product_name
        product_image_url
        purchase_quantity
        price
        total_amount
        created_at
      }
    }
    total_count
  }
}
`
export const GET_ORDERS = /* GraphQL */`
query GetOrders($input: ordersFilterInput) {
  getOrders(input: $input) {
    result {
      id
      order_number
      customer_id
      shipping_fee
      total_amount
      order_status
      payment_status
      shipping_status
      recipient_name
      recipient_phone
      shipping_city
      shipping_district
      shipping_address
      shipping_zip_code
      note
      paid_at
      completed_at
      cancelled_at
      cancel_reason
      created_at
      updated_at
      payment_method
      order_items {
        id
        order_id
        product_id
        sku
        product_name
        product_image_url
        purchase_quantity
        price
        total_amount
        created_at
      }
    }
    total_count
    page
    pageSize
  }
}
`
export const GET_ORDERS_BY_ID = /* GraphQL */`
query GetOrderById($orderId: ID!) {
  getOrderById(id: $orderId) {
    result {
      id
      order_number
      customer_id
      shipping_fee
      total_amount
      order_status
      payment_status
      shipping_status
      recipient_name
      recipient_phone
      shipping_city
      shipping_district
      shipping_address
      shipping_zip_code
      note
      paid_at
      completed_at
      cancelled_at
      cancel_reason
      created_at
      updated_at
      payment_method
      order_items {
        id
        order_id
        product_id
        sku
        product_name
        product_image_url
        purchase_quantity
        price
        total_amount
        created_at
      }
    }
  }
}
`

export const UPDATE_ORDER_STATUS = /* GraphQL */`
mutation UpdateOrderStatus($input: updateOrderStatusInput) {
  updateOrderStatus(input: $input) {
    updateDetails {
      id
      order_number
      customer_id
      shipping_fee
      total_amount
      order_status
      payment_status
      shipping_status
      recipient_name
      recipient_phone
      shipping_city
      shipping_district
      shipping_address
      shipping_zip_code
      note
      paid_at
      completed_at
      cancelled_at
      cancel_reason
      created_at
      updated_at
      payment_method
      order_items {
        id
        order_id
        product_id
        sku
        product_name
        product_image_url
        purchase_quantity
        price
        total_amount
        created_at
      }
    }
  }
}
`

export const UPDATE_PAYMENT_STATUS = /* GraphQL */`
mutation UpdatePaymentStatus($input: updatePaymentStatusInput) {
  updatePaymentStatus(input: $input) {
    updatePaymentDetails {
      id
      order_number
      customer_id
      shipping_fee
      total_amount
      order_status
      payment_status
      shipping_status
      recipient_name
      recipient_phone
      shipping_city
      shipping_district
      shipping_address
      shipping_zip_code
      note
      paid_at
      completed_at
      cancelled_at
      cancel_reason
      created_at
      updated_at
      payment_method
      order_items {
        id
        order_id
        product_id
        sku
        product_name
        product_image_url
        purchase_quantity
        price
        total_amount
        created_at
      }
    }
  }
}
`

export const UPDATE_SHIPPING_STATUS = /* GraphQL */`
mutation UpdateShippingStatus($input: updateShippingStatusInput) {
  updateShippingStatus(input: $input) {
    updateShippingDetails {
      id
      order_number
      customer_id
      shipping_fee
      total_amount
      order_status
      payment_status
      shipping_status
      recipient_name
      recipient_phone
      shipping_city
      shipping_district
      shipping_address
      shipping_zip_code
      note
      paid_at
      completed_at
      cancelled_at
      cancel_reason
      created_at
      updated_at
      payment_method
      order_items {
        id
        order_id
        product_id
        sku
        product_name
        product_image_url
        purchase_quantity
        price
        total_amount
        created_at
      }
    }
  }
}
`

export const UPDATE_ORDER_NOTE = /* GraphQL */`
mutation UpdateOrderNote($input: updateOrderNoteInput) {
  updateOrderNote(input: $input) {
    updateOrderNoteDetails {
      id
      order_number
      customer_id
      shipping_fee
      total_amount
      order_status
      payment_status
      shipping_status
      recipient_name
      recipient_phone
      shipping_city
      shipping_district
      shipping_address
      shipping_zip_code
      note
      paid_at
      completed_at
      cancelled_at
      cancel_reason
      created_at
      updated_at
      payment_method
      order_items {
        id
        order_id
        product_id
        sku
        product_name
        product_image_url
        purchase_quantity
        price
        total_amount
        created_at
      }
    }
  }
}
`

export const GET_ORDERS_STATISTICS = /* GraphQL */`
query GetOrdersStatistics {
  getOrdersStatistics {
    total_orders
    pending_orders
    processing_orders
    completed_orders
    cancelled_orders
  }
}
`

export const GET_ORDERS_BY_CUSTOMER_ID = /* GraphQL */`
query GetOrderByCustomerId($id: String) {
  getOrderByCustomerId(id: $id) {
    orders {
      id
      order_number
      customer_id
      shipping_fee
      total_amount
      order_status
      payment_status
      shipping_status
      recipient_name
      recipient_phone
      shipping_city
      shipping_district
      shipping_address
      shipping_zip_code
      note
      paid_at
      completed_at
      cancelled_at
      cancel_reason
      created_at
      updated_at
      payment_method
      order_items {
        id
        order_id
        product_id
        sku
        product_name
        product_image_url
        purchase_quantity
        price
        total_amount
        created_at
      }
    }
  }
}
`

export const GET_ORDERS_STATISTICS_BY_CUSTOMER_ID = /* GraphQL */`
query GetOrderStatisticsByCustomerId($id: String) {
  getOrderStatisticsByCustomerId(id: $id) {
    total_orders
    total_spent
    avg_price
    last_order_date
  }
}
`
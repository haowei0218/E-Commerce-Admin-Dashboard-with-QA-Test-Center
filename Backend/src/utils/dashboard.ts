import { ServerContext } from "../type/admin-users/basic.js";

export async function fetchDashboardStatistics(context: ServerContext) {
    const result = await context.db.query(`
        select
  (
    select
      SUM(total_amount)
    from
      orders 
    WHERE created_at >= CURRENT_DATE
      AND created_at < CURRENT_DATE + 1
  ) as total_orders_amount, (
    select
      COUNT(*)
    from
      customers
    WHERE created_at >= CURRENT_DATE
      AND created_at < CURRENT_DATE + 1
  ) as new_register_customer, (
    select
      COUNT(*)
    from
      orders
    WHERE created_at >= CURRENT_DATE
      AND created_at < CURRENT_DATE + 1
  ) as total_orders ,(
    select
      COALESCE(ROUND(AVG(total_amount)::numeric, 2), 0)
    from
      orders
    WHERE created_at >= CURRENT_DATE
      AND created_at < CURRENT_DATE + 1
  ) as average_orders_value
        `)

    return {
        total_orders_amount: result.rows[0].total_orders_amount ?? 0,
        total_orders: result.rows[0].total_orders,
        new_register_customer: result.rows[0].new_register_customer,
        average_orders_value: result.rows[0].average_orders_value
    }
}


export async function fetchOrder(context: ServerContext) {
    const result = await context.db.query(`
        SELECT
  o.order_number,
  o.order_status,
  o.total_amount,
  o.created_at,
  c.name AS customer
FROM orders AS o
INNER JOIN customers AS c ON o.customer_id = c.id
ORDER BY o.created_at DESC;
        `)

    return {
        list: result.rows
    }

}

export async function fetchDashboardNeedAttention(context: ServerContext) {
    const result = await context.db.query(`
        select 
        (select COUNT(CASE WHEN payment_status='refunded' THEN 1 END) from orders) as refunded_orders ,
        (select COUNT(CASE WHEN shipping_status='shipped' THEN 1 END) from orders) as shipping_orders ,
        (select COUNT(CASE WHEN stock_quantity < 10 THEN 1 END) from products) as low_stock_products 
        `)
    return {
        low_stock_products: result.rows[0].low_stock_products,
        shipping_orders: result.rows[0].shipping_orders,
        refunded_request: result.rows[0].refunded_orders
    }
}
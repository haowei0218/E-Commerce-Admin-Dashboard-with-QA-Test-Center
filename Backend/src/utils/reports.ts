import { OverViewPayload } from "../type/reports/basic.js";
import { ServerContext } from "../type/admin-users/basic.js";

// 可以透過 "INTERVAL" 'month'進行月份增減
export function getCurrentDate() {
    const start = `($1::timestamptz AT TIME ZONE 'Asia/Taipei')::date`
    const end = `($2::timestamptz AT TIME ZONE 'Asia/Taipei')::date`
    const periodDays = `(${end} - ${start} + 1)`
    const previousPeriodStart = `(${start} - ${periodDays})`
    const previousPeriodEnd = `(${start} - 1)`

    const range = `
    (${start} IS NULL OR
        created_at >= (${start}::timestamp AT TIME ZONE 'Asia/Taipei'))
    AND
    (${end} IS NULL OR
        created_at < ((${end} + INTERVAL '1 day') AT TIME ZONE 'Asia/Taipei'))
`
    const previousPeriodRange = `
    (${previousPeriodStart}::timestamptz IS NULL OR created_at >= (
            ${previousPeriodStart}::timestamp AT TIME ZONE 'Asia/Taipei'
        )) 
         AND
    (${previousPeriodEnd} IS NULL OR
        created_at < ((${previousPeriodEnd} + INTERVAL '1 day') AT TIME ZONE 'Asia/Taipei'))
        `
    return { range: range, previousPeriodRange: previousPeriodRange }
}

export async function fetchOverViewKPI(payload: OverViewPayload, context: ServerContext) {
    const { range, previousPeriodRange } = getCurrentDate()

    const NetRevenueQuery = await context.db.query(`
        SELECT
            current_value,
            previous_period_value,
            (current_value - previous_period_value) AS different_value,
            ROUND(
                (current_value - previous_period_value)::numeric
                / NULLIF(previous_period_value, 0)
                * 100,
                2
            ) AS growth_rate
        FROM (
            SELECT
            (select COALESCE(SUM(total_amount), 0) from orders where order_status='completed' and payment_status='paid' and ${range}) as current_value ,
            (select COALESCE(SUM(total_amount), 0) from orders where order_status='completed' and payment_status='paid' and ${previousPeriodRange}) as previous_period_value
            ) AS revenue
                
        `, [payload.startDate, payload.endDate])

    const TotalOrderQuery = await context.db.query(`
        SELECT
            current_value,
            previous_period_value,
            (
                COALESCE(current_value, 0)
                - COALESCE(previous_period_value, 0)
            ) AS different_value,
            ROUND(
                (current_value - previous_period_value)::numeric
                / NULLIF(previous_period_value, 0)
                * 100,
                2
            ) AS growth_rate
        FROM (
            SELECT
            (select COUNT(*) from orders where  ${range}) as current_value ,
            (select COUNT(*) from orders where  ${previousPeriodRange}) as previous_period_value 
            ) AS revenue
                
        `, [payload.startDate, payload.endDate])


    const AverageOrderValueQuery = await context.db.query(`
        SELECT
            current_value,
            previous_period_value,
            (current_value - previous_period_value) AS different_value,
            ROUND(
                (current_value - previous_period_value)::numeric
                / NULLIF(previous_period_value, 0)
                * 100,
                2
            ) AS growth_rate
        FROM (
            SELECT
            (select COALESCE(ROUND(AVG(total_amount), 2), 0) from orders where order_status='completed' and shipping_status='delivered' and payment_status='paid' and ${range}) as current_value ,
            (select COALESCE(ROUND(AVG(total_amount), 2), 0) from orders where order_status='completed' and shipping_status='delivered' and payment_status='paid' and ${previousPeriodRange}) as previous_period_value
            ) AS revenue
                
        `, [payload.startDate, payload.endDate])

    const NewCustomersQuery = await context.db.query(`
        SELECT
            current_value,
            previous_period_value,
            (current_value - previous_period_value) AS different_value,
            ROUND(
                (current_value - previous_period_value)::numeric
                / NULLIF(previous_period_value, 0)
                * 100,
                2
            ) AS growth_rate
        FROM (
            SELECT
            (select COUNT(*) from customers where ${range}) as current_value ,
            (select COUNT(*) from customers where ${previousPeriodRange}) as previous_period_value
            ) AS revenue
                
        `, [payload.startDate, payload.endDate])
    console.log(TotalOrderQuery.rows[0])
    return {
        NetRevenue: NetRevenueQuery.rows[0],
        TotalOrders: TotalOrderQuery.rows[0],
        AverageOrderValue: AverageOrderValueQuery.rows[0],
        NewCustomers: NewCustomersQuery.rows[0]
    }

}


export async function fetchReportOrderStatusSummary(payload: OverViewPayload, context: ServerContext) {
    const { range } = getCurrentDate()
    const summaryQuery = await context.db.query(`
            select 
                (select COUNT(*) from orders where ${range}) as total_orders,
                (select COUNT(*) from orders where order_status='completed' and ${range}) as completed_orders,
                (select COUNT(*) from orders where order_status='processing' and ${range}) as processing_orders,
                (select COUNT(*) from orders where order_status='pending' and ${range}) as pending_orders,
                (select COUNT(*) from orders where order_status='cancelled' and ${range}) as cancelled_orders
        `, [payload.startDate, payload.endDate])
    const total = summaryQuery.rows[0].total_orders

    return {
        completed_orders: {
            value: summaryQuery.rows[0].completed_orders,
            share_value: (summaryQuery.rows[0].completed_orders / total * 100).toFixed(2)
        },
        processing_orders: {
            value: summaryQuery.rows[0].processing_orders,
            share_value: (summaryQuery.rows[0].processing_orders / total * 100).toFixed(2)
        },
        pending_orders: {
            value: summaryQuery.rows[0].pending_orders,
            share_value: (summaryQuery.rows[0].pending_orders / total * 100).toFixed(2)
        },
        cancelled_orders: {
            value: summaryQuery.rows[0].cancelled_orders,
            share_value: (summaryQuery.rows[0].cancelled_orders / total * 100).toFixed(2)
        },
    }
}


export async function fetchReportsTopProducts(payload: OverViewPayload, context: ServerContext) {
    const { range } = getCurrentDate()
    const TopProductsQuery = await context.db.query(`
        SELECT
            oi.product_id,
            oi.product_name,
            oi.product_image_url,
            SUM(oi.total_amount) AS total_price,
            SUM(oi.purchase_quantity) AS total_quantity
        FROM orders AS o
        INNER JOIN order_items AS oi
            ON o.id = oi.order_id
        WHERE o.order_status = 'completed'
            AND o.payment_status = 'paid'
            AND o.shipping_status = 'delivered'
            AND ${range}
        GROUP BY
            oi.product_id,
            oi.product_name,
            oi.product_image_url
            ORDER BY total_quantity DESC
            LIMIT 5
        `, [payload.startDate, payload.endDate])
    return {
        result: TopProductsQuery.rows
    }

}


export async function fetchDailyRevenue(payload: OverViewPayload, context: ServerContext) {
    const { range } = getCurrentDate()
    const dailyRevenueQuery = await context.db.query(`
        SELECT
            (created_at AT TIME ZONE 'Asia/Taipei')::date AS date,
            SUM(total_amount) AS revenue
            FROM orders
        WHERE ${range}
        GROUP BY date
        ORDER BY date DESC 
        `, [payload.startDate, payload.endDate])
    return {
        result: dailyRevenueQuery.rows
    }
}


export async function fetchSalesOverViewKPI(payload: OverViewPayload, context: ServerContext) {
    const { range, previousPeriodRange } = getCurrentDate()
    const GrossRevenueQuery = await context.db.query(`
        SELECT
            current_value,
            previous_period_value,
            (current_value - previous_period_value) AS different_value,
            ROUND(
                (current_value - previous_period_value)::numeric
                / NULLIF(previous_period_value, 0)
                * 100,
                2
            ) AS growth_rate
        FROM (
            SELECT
            (select COALESCE(SUM(total_amount), 0) from orders WHERE payment_status IN ('paid', 'refunded') and ${range}) as current_value ,
            (select COALESCE(SUM(total_amount), 0) from orders WHERE payment_status IN ('paid', 'refunded') and ${previousPeriodRange}) as previous_period_value
            ) AS revenue
                
        `, [payload.startDate, payload.endDate])
    const NetRevenueQuery = await context.db.query(`
        SELECT
            current_value,
            previous_period_value,
            (current_value - previous_period_value) AS different_value,
            ROUND(
                (current_value - previous_period_value)::numeric
                / NULLIF(previous_period_value, 0)
                * 100,
                2
            ) AS growth_rate
        FROM (
            SELECT
            (select COALESCE(SUM(total_amount), 0) from orders where order_status='completed' and payment_status='paid' and ${range}) as current_value ,
            (select COALESCE(SUM(total_amount), 0) from orders where order_status='completed' and payment_status='paid' and ${previousPeriodRange}) as previous_period_value
            ) AS revenue
                
        `, [payload.startDate, payload.endDate])



    const AverageOrderValueQuery = await context.db.query(`
        SELECT
            current_value,
            previous_period_value,
            (current_value - previous_period_value) AS different_value,
            ROUND(
                (current_value - previous_period_value)::numeric
                / NULLIF(previous_period_value, 0)
                * 100,
                2
            ) AS growth_rate
        FROM (
            SELECT
            (select COALESCE(ROUND(AVG(total_amount), 2), 0) from orders where order_status='completed' and shipping_status='delivered' and payment_status='paid' and ${range}) as current_value ,
            (select COALESCE(ROUND(AVG(total_amount), 2), 0) from orders where order_status='completed' and shipping_status='delivered' and payment_status='paid' and ${previousPeriodRange}) as previous_period_value
            ) AS revenue
                
        `, [payload.startDate, payload.endDate])

    const RefundRateQuery = await context.db.query(`
        SELECT
            current_value,
            previous_period_value,
            (current_value - previous_period_value) AS different_value,
            ROUND(
                (current_value - previous_period_value)::numeric
                / NULLIF(previous_period_value, 0)
                * 100,
                2
            ) AS growth_rate
        FROM (
            SELECT
            (select COUNT(*) from orders where payment_status='refunded' and ${range}) as current_value ,
            (select COUNT(*) from orders where payment_status='refunded' and ${previousPeriodRange}) as previous_period_value
            ) AS revenue
                
        `, [payload.startDate, payload.endDate])

    return {
        GrossRevenue: GrossRevenueQuery.rows[0],
        NetRevenue: NetRevenueQuery.rows[0],
        AverageOrderValue: AverageOrderValueQuery.rows[0],
        RefundCount: RefundRateQuery.rows[0]
    }

}


export async function fetchOrderPerformance(payload: OverViewPayload, context: ServerContext) {
    const { range, previousPeriodRange } = getCurrentDate()

    const TotalOrderPerformanceQuery = await context.db.query(`
        SELECT
            current_value,
            ROUND(
                (current_value - previous_period_value)::numeric
                / NULLIF(previous_period_value, 0)
                * 100,
                2
            ) AS growth_rate
        FROM (
            SELECT
            (select COUNT(*) from orders where ${range}) as current_value ,
            (select COUNT(*) from orders where ${previousPeriodRange}) as previous_period_value
            ) AS revenue
                
        `, [payload.startDate, payload.endDate])

    const CompletedOrderPerformanceQuery = await context.db.query(`
        SELECT
            current_value,
            ROUND(
                (current_value - previous_period_value)::numeric
                / NULLIF(previous_period_value, 0)
                * 100,
                2
            ) AS growth_rate
        FROM (
            SELECT
            (select COUNT(*) from orders WHERE order_status='completed' and ${range}) as current_value ,
            (select COUNT(*) from orders WHERE order_status='completed' and ${previousPeriodRange}) as previous_period_value
            ) AS revenue
                
        `, [payload.startDate, payload.endDate])

    const CancelledOrderPerformanceQuery = await context.db.query(`
        SELECT
            current_value,
            ROUND(
                (current_value - previous_period_value)::numeric
                / NULLIF(previous_period_value, 0)
                * 100,
                2
            ) AS growth_rate
        FROM (
            SELECT
            (select COUNT(*) from orders WHERE order_status='cancelled' and ${range}) as current_value ,
            (select COUNT(*) from orders WHERE order_status='cancelled' and ${previousPeriodRange}) as previous_period_value
            ) AS revenue
                
        `, [payload.startDate, payload.endDate])

    const AverageFulfillmentTimePerformanceQuery = await context.db.query(`
    SELECT
        ROUND(current_value, 2) AS current_value,
        ROUND(
            (current_value - previous_period_value)::numeric
            / NULLIF(previous_period_value, 0)
            * 100,
            2
        ) AS growth_rate
    FROM (
        SELECT
            (
                SELECT AVG(
                    EXTRACT(EPOCH FROM (completed_at - created_at))
                    / 86400
                )
                FROM orders
                WHERE order_status = 'completed'
                AND completed_at IS NOT NULL
                AND ${range}
            ) AS current_value,

            (
                SELECT AVG(
                    EXTRACT(EPOCH FROM (completed_at - created_at))
                    / 86400
                )
                FROM orders
                WHERE order_status = 'completed'
                AND completed_at IS NOT NULL
                AND ${previousPeriodRange}
            ) AS previous_period_value
    ) AS revenue
`, [payload.startDate, payload.endDate])
    return {
        total_orders: TotalOrderPerformanceQuery.rows[0],
        completed_orders: CompletedOrderPerformanceQuery.rows[0],
        cancelled_orders: CancelledOrderPerformanceQuery.rows[0],
        average_fulfillment_time: AverageFulfillmentTimePerformanceQuery.rows[0]
    }
}
import { OverViewPayload } from "../type/reports/basic.js";
import { ServerContext } from "../type/admin-users/basic.js";

// 可以透過 "INTERVAL" 'month'進行月份增減


export async function fetchOverViewKPI(payload: OverViewPayload, context: ServerContext) {

    const start = `($1::timestamptz AT TIME ZONE 'Asia/Taipei')::date`
    const end = `($2::timestamptz AT TIME ZONE 'Asia/Taipei')::date`
    const periodDays = `(${end} - ${start})`
    const previousPeriodStart = `(${start} - ${periodDays})`
    const previousPeriodEnd = start

    const range = `
    (${start} IS NULL OR
        created_at >= (${start}::timestamp AT TIME ZONE 'Asia/Taipei'))
    AND
    (${end} IS NULL OR
        created_at < ((${end} + INTERVAL '1 day') AT TIME ZONE 'Asia/Taipei'))
`
    const previousPeriodRange = `
    (${previousPeriodStart}::timestamptz IS NULL OR created_at >= ${previousPeriodStart})    
         AND
    (${previousPeriodEnd} IS NULL OR
        created_at < ((${previousPeriodEnd} + INTERVAL '1 day') AT TIME ZONE 'Asia/Taipei'))
        `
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
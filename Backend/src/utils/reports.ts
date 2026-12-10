import { OverViewPayload } from "../type/reports/basic.js";
import { ServerContext } from "../type/admin-users/basic.js";
import { getOrdersResponse } from "../schema/orders/orders.type.js";

// 可以透過 "INTERVAL" 'month'進行月份增減
export function getCurrentDate() {
    const start = `($1::timestamptz AT TIME ZONE 'Asia/Taipei')::date`;
    const end = `($2::timestamptz AT TIME ZONE 'Asia/Taipei')::date`;
    const periodDays = `(${end} - ${start} + 1)`;
    const previousPeriodStart = `(${start} - ${periodDays})`;
    const previousPeriodEnd = `(${start} - 1)`;

    const range = `
    (${start} IS NULL OR
        created_at >= (${start}::timestamp AT TIME ZONE 'Asia/Taipei'))
    AND
    (${end} IS NULL OR
        created_at < ((${end} + INTERVAL '1 day') AT TIME ZONE 'Asia/Taipei'))
`;
    const previousPeriodRange = `
    (${previousPeriodStart}::timestamptz IS NULL OR created_at >= (
            ${previousPeriodStart}::timestamp AT TIME ZONE 'Asia/Taipei'
        )) 
         AND
    (${previousPeriodEnd} IS NULL OR
        created_at < ((${previousPeriodEnd} + INTERVAL '1 day') AT TIME ZONE 'Asia/Taipei'))
        `;
    return { range: range, previousPeriodRange: previousPeriodRange };
}

export function getOrderItemCurrentDate() {
    const start = `($1::timestamptz AT TIME ZONE 'Asia/Taipei')::date`;
    const end = `($2::timestamptz AT TIME ZONE 'Asia/Taipei')::date`;
    const periodDays = `(${end} - ${start} + 1)`;
    const previousPeriodStart = `(${start} - ${periodDays})`;
    const previousPeriodEnd = `(${start} - 1)`;

    const order_range = `
    (${start} IS NULL OR
        o.created_at >= (${start}::timestamp AT TIME ZONE 'Asia/Taipei'))
    AND
    (${end} IS NULL OR
        o.created_at < ((${end} + INTERVAL '1 day') AT TIME ZONE 'Asia/Taipei'))
`;
    const order_previousPeriodRange = `
    (${previousPeriodStart}::timestamptz IS NULL OR o.created_at >= (
            ${previousPeriodStart}::timestamp AT TIME ZONE 'Asia/Taipei'
        )) 
         AND
    (${previousPeriodEnd} IS NULL OR
        o.created_at < ((${previousPeriodEnd} + INTERVAL '1 day') AT TIME ZONE 'Asia/Taipei'))
        `;
    return { order_range, order_previousPeriodRange }
}

export async function fetchOverViewKPI(
    payload: OverViewPayload,
    context: ServerContext,
) {
    const { range, previousPeriodRange } = getCurrentDate();

    const NetRevenueQuery = await context.db.query(
        `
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
                
        `,
        [payload.startDate, payload.endDate],
    );

    const TotalOrderQuery = await context.db.query(
        `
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
                
        `,
        [payload.startDate, payload.endDate],
    );

    const AverageOrderValueQuery = await context.db.query(
        `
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
                
        `,
        [payload.startDate, payload.endDate],
    );

    const NewCustomersQuery = await context.db.query(
        `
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
                
        `,
        [payload.startDate, payload.endDate],
    );
    console.log(TotalOrderQuery.rows[0]);
    return {
        NetRevenue: NetRevenueQuery.rows[0],
        TotalOrders: TotalOrderQuery.rows[0],
        AverageOrderValue: AverageOrderValueQuery.rows[0],
        NewCustomers: NewCustomersQuery.rows[0],
    };
}

export async function fetchReportOrderStatusSummary(
    payload: OverViewPayload,
    context: ServerContext,
) {
    const { range } = getCurrentDate();
    const summaryQuery = await context.db.query(
        `
            select 
                (select COUNT(*) from orders where ${range}) as total_orders,
                (select COUNT(*) from orders where order_status='completed' and ${range}) as completed_orders,
                (select COUNT(*) from orders where order_status='processing' and ${range}) as processing_orders,
                (select COUNT(*) from orders where order_status='pending' and ${range}) as pending_orders,
                (select COUNT(*) from orders where order_status='cancelled' and ${range}) as cancelled_orders
        `,
        [payload.startDate, payload.endDate],
    );
    const total = summaryQuery.rows[0].total_orders;

    return {
        completed_orders: {
            value: summaryQuery.rows[0].completed_orders,
            share_value: (
                (summaryQuery.rows[0].completed_orders / total) *
                100
            ).toFixed(2),
        },
        processing_orders: {
            value: summaryQuery.rows[0].processing_orders,
            share_value: (
                (summaryQuery.rows[0].processing_orders / total) *
                100
            ).toFixed(2),
        },
        pending_orders: {
            value: summaryQuery.rows[0].pending_orders,
            share_value: (
                (summaryQuery.rows[0].pending_orders / total) *
                100
            ).toFixed(2),
        },
        cancelled_orders: {
            value: summaryQuery.rows[0].cancelled_orders,
            share_value: (
                (summaryQuery.rows[0].cancelled_orders / total) *
                100
            ).toFixed(2),
        },
    };
}

export async function fetchReportsTopProducts(
    payload: OverViewPayload,
    context: ServerContext,
) {
    const start = `($1::timestamptz AT TIME ZONE 'Asia/Taipei')::date`;
    const end = `($2::timestamptz AT TIME ZONE 'Asia/Taipei')::date`;

    const order_range = `
    (${start} IS NULL OR
        o.created_at >= (${start}::timestamp AT TIME ZONE 'Asia/Taipei'))
    AND
    (${end} IS NULL OR
        o.created_at < ((${end} + INTERVAL '1 day') AT TIME ZONE 'Asia/Taipei'))
`;
    const TopProductsQuery = await context.db.query(
        `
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
            AND ${order_range}
        GROUP BY
            oi.product_id,
            oi.product_name,
            oi.product_image_url
            ORDER BY total_quantity DESC
            LIMIT 5
        `,
        [payload.startDate, payload.endDate],
    );
    return {
        result: TopProductsQuery.rows,
    };
}

export async function fetchDailyRevenue(
    payload: OverViewPayload,
    context: ServerContext,
) {
    const { range } = getCurrentDate();
    const dailyRevenueQuery = await context.db.query(
        `
        SELECT
            (created_at AT TIME ZONE 'Asia/Taipei')::date AS date,
            SUM(total_amount) AS revenue
            FROM orders
        WHERE ${range}
        GROUP BY date
        ORDER BY date DESC 
        `,
        [payload.startDate, payload.endDate],
    );
    return {
        result: dailyRevenueQuery.rows,
    };
}

export async function fetchSalesOverViewKPI(
    payload: OverViewPayload,
    context: ServerContext,
) {
    const { range, previousPeriodRange } = getCurrentDate();
    const GrossRevenueQuery = await context.db.query(
        `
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
                
        `,
        [payload.startDate, payload.endDate],
    );
    const NetRevenueQuery = await context.db.query(
        `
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
                
        `,
        [payload.startDate, payload.endDate],
    );

    const AverageOrderValueQuery = await context.db.query(
        `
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
                
        `,
        [payload.startDate, payload.endDate],
    );

    const RefundRateQuery = await context.db.query(
        `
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
                
        `,
        [payload.startDate, payload.endDate],
    );

    return {
        GrossRevenue: GrossRevenueQuery.rows[0],
        NetRevenue: NetRevenueQuery.rows[0],
        AverageOrderValue: AverageOrderValueQuery.rows[0],
        RefundCount: RefundRateQuery.rows[0],
    };
}

export async function fetchOrderPerformance(
    payload: OverViewPayload,
    context: ServerContext,
) {
    const { range, previousPeriodRange } = getCurrentDate();

    const TotalOrderPerformanceQuery = await context.db.query(
        `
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
                
        `,
        [payload.startDate, payload.endDate],
    );

    const CompletedOrderPerformanceQuery = await context.db.query(
        `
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
                
        `,
        [payload.startDate, payload.endDate],
    );

    const CancelledOrderPerformanceQuery = await context.db.query(
        `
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
                
        `,
        [payload.startDate, payload.endDate],
    );

    const AverageFulfillmentTimePerformanceQuery = await context.db.query(
        `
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
`,
        [payload.startDate, payload.endDate],
    );
    return {
        total_orders: TotalOrderPerformanceQuery.rows[0],
        completed_orders: CompletedOrderPerformanceQuery.rows[0],
        cancelled_orders: CancelledOrderPerformanceQuery.rows[0],
        average_fulfillment_time: AverageFulfillmentTimePerformanceQuery.rows[0],
    };
}

export async function fetProductPerformanceViewKPI(
    payload: OverViewPayload,
    context: ServerContext,
) {
    const start = `($1::timestamptz AT TIME ZONE 'Asia/Taipei')::date`;
    const end = `($2::timestamptz AT TIME ZONE 'Asia/Taipei')::date`;
    const periodDays = `(${end} - ${start} + 1)`;
    const previousPeriodStart = `(${start} - ${periodDays})`;
    const previousPeriodEnd = `(${start} - 1)`;

    const order_range = `
    (${start} IS NULL OR
        o.created_at >= (${start}::timestamp AT TIME ZONE 'Asia/Taipei'))
    AND
    (${end} IS NULL OR
        o.created_at < ((${end} + INTERVAL '1 day') AT TIME ZONE 'Asia/Taipei'))
`;
    const order_previousPeriodRange = `
    (${previousPeriodStart}::timestamptz IS NULL OR o.created_at >= (
            ${previousPeriodStart}::timestamp AT TIME ZONE 'Asia/Taipei'
        )) 
         AND
    (${previousPeriodEnd} IS NULL OR
        o.created_at < ((${previousPeriodEnd} + INTERVAL '1 day') AT TIME ZONE 'Asia/Taipei'))
        `;
    const { range, previousPeriodRange } = getCurrentDate();

    const CurrentTotalAmountQuery = await context.db.query(
        `
            SELECT
                SUM(product_performance.total_price) as totalAmountWithDateRange
            FROM
                (
                    SELECT
                        oi.product_id,
                        oi.product_name,
                        oi.product_image_url,
                        SUM(oi.total_amount) AS total_price,
                        SUM(oi.purchase_quantity) AS total_quantity
                    FROM
                        orders AS o
                        INNER JOIN order_items AS oi ON o.id = oi.order_id
                    WHERE
                        o.order_status = 'completed'
                        AND o.payment_status = 'paid'
                        AND o.shipping_status = 'delivered'
                        AND ${order_range}
                    GROUP BY
                        oi.product_id,
                        oi.product_name,
                        oi.product_image_url
                    ORDER BY
                        total_quantity DESC
                ) AS product_performance
        `,
        [payload.startDate, payload.endDate],
    );
    const TopProductsQuery = await context.db.query(
        `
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
            AND ${order_range}
        GROUP BY
            oi.product_id,
            oi.product_name,
            oi.product_image_url
            ORDER BY total_price DESC
        `,
        [payload.startDate, payload.endDate],
    );
    const PreviousPeriodTotalAmountQuery = await context.db.query(
        `
            SELECT
                SUM(product_performance.total_price) as totalAmountWithDateRange
            FROM
                (
                    SELECT
                        oi.product_id,
                        oi.product_name,
                        oi.product_image_url,
                        SUM(oi.total_amount) AS total_price,
                        SUM(oi.purchase_quantity) AS total_quantity
                    FROM
                        orders AS o
                        INNER JOIN order_items AS oi ON o.id = oi.order_id
                    WHERE
                        o.order_status = 'completed'
                        AND o.payment_status = 'paid'
                        AND o.shipping_status = 'delivered'
                        AND ${order_previousPeriodRange}
                    GROUP BY
                        oi.product_id,
                        oi.product_name,
                        oi.product_image_url
                    ORDER BY
                        total_quantity DESC
                ) AS product_performance
        `,
        [payload.startDate, payload.endDate],
    );
    const PreviousPeriodTopProductsQuery = await context.db.query(
        `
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
            AND ${order_previousPeriodRange}
        GROUP BY
            oi.product_id,
            oi.product_name,
            oi.product_image_url
            ORDER BY total_quantity DESC
            LIMIT 5
        `,
        [payload.startDate, payload.endDate],
    );
    const CurrentRefundedRate = await context.db.query(
        `
        SELECT
            COUNT(*) FILTER (
                WHERE
                    payment_status = 'refunded'
            ) AS refunded_orders,
            COUNT(*) FILTER (
                WHERE
                    payment_status IN ('paid', 'refunded')
            ) AS total_paid_orders,
            COALESCE(
                ROUND(
                    COUNT(*) FILTER (
                        WHERE
                            payment_status = 'refunded'
                    ) * 100.0 / NULLIF(
                        COUNT(*) FILTER (
                            WHERE
                                payment_status IN ('paid', 'refunded')
                        ),
                        0
                    ),
                    2
                ),
                0
            ) AS refund_rate
        FROM
            orders
        WHERE
            ${range}
        `,
        [payload.startDate, payload.endDate],
    );
    const PreviousPeriodRefundedRate = await context.db.query(
        `
        SELECT
            COUNT(*) FILTER (
                WHERE
                    payment_status = 'refunded'
            ) AS refunded_orders,
            COUNT(*) FILTER (
                WHERE
                    payment_status IN ('paid', 'refunded')
            ) AS total_paid_orders,
            COALESCE(
                ROUND(
                    COUNT(*) FILTER (
                        WHERE
                            payment_status = 'refunded'
                    ) * 100.0 / NULLIF(
                        COUNT(*) FILTER (
                            WHERE
                                payment_status IN ('paid', 'refunded')
                        ),
                        0
                    ),
                    2
                ),
                0
            ) AS refund_rate
        FROM
            orders
        WHERE
            ${previousPeriodRange}
        `,
        [payload.startDate, payload.endDate],
    );

    const CurrentDateTotalPricePercent =
        TopProductsQuery.rows[0].total_price /
        CurrentTotalAmountQuery.rows[0].totalamountwithdaterange;
    const PrevioustPeriodDateTotalPricePercent =
        PreviousPeriodTopProductsQuery.rows[0].total_price /
        PreviousPeriodTotalAmountQuery.rows[0].totalamountwithdaterange;

    return {
        topProduct: {
            product_name: TopProductsQuery.rows[0].product_name,
            purchase_quantity: TopProductsQuery.rows[0].total_quantity,
        },
        ProductRevenueShare: {
            current_value: CurrentDateTotalPricePercent.toFixed(2),
            different_value: (
                CurrentDateTotalPricePercent - PrevioustPeriodDateTotalPricePercent
            ).toFixed(2),
        },
        ProductSold: {
            current_value: TopProductsQuery.rowCount,
        },
        refundedRate: {
            current_value: CurrentRefundedRate.rows[0].refund_rate,
            different_value:
                CurrentRefundedRate.rows[0].refund_rate -
                PreviousPeriodRefundedRate.rows[0].refund_rate,
        },
    };
}

export async function fetchProductPerformanceComparsion(
    payload: OverViewPayload,
    context: ServerContext,
) {
    const start = `($1::timestamptz AT TIME ZONE 'Asia/Taipei')::date`;
    const end = `($2::timestamptz AT TIME ZONE 'Asia/Taipei')::date`;
    const periodDays = `(${end} - ${start} + 1)`;
    const previousPeriodStart = `(${start} - ${periodDays})`;
    const previousPeriodEnd = `(${start} - 1)`;
    const { range, previousPeriodRange } = getCurrentDate();

    const order_range = `
    (${start} IS NULL OR
        o.created_at >= (${start}::timestamp AT TIME ZONE 'Asia/Taipei'))
    AND
    (${end} IS NULL OR
        o.created_at < ((${end} + INTERVAL '1 day') AT TIME ZONE 'Asia/Taipei'))
`;
    const order_previousPeriodRange = `
    (${previousPeriodStart}::timestamptz IS NULL OR o.created_at >= (
            ${previousPeriodStart}::timestamp AT TIME ZONE 'Asia/Taipei'
        )) 
         AND
    (${previousPeriodEnd} IS NULL OR
        o.created_at < ((${previousPeriodEnd} + INTERVAL '1 day') AT TIME ZONE 'Asia/Taipei'))
        `;

    const TotalRevenueQuery = await context.db.query(
        `
            SELECT
                ROUND(current_value::numeric, 2) AS current_value,
                ROUND(previous_period_value::numeric, 2) AS previous_period_value,
                ROUND(
                    (current_value - previous_period_value)::numeric,
                    2
                ) AS different_value,
                ROUND(
                    (current_value - previous_period_value)::numeric / NULLIF(previous_period_value, 0) * 100,
                    2
                ) AS growth_rate
            FROM
                (
                    SELECT
                        (
                            SELECT
                                COALESCE(SUM(total_amount), 0)
                            FROM
                                orders
                            WHERE
                                order_status = 'completed'
                                AND payment_status = 'paid'
                                AND ${range}
                        ) AS current_value,
                        (
                            SELECT
                                COALESCE(SUM(total_amount), 0)
                            FROM
                                orders
                            WHERE
                                order_status = 'completed'
                                AND payment_status = 'paid'
                                AND ${previousPeriodRange}
                        ) AS previous_period_value
                ) AS revenue
        `,
        [payload.startDate, payload.endDate],
    );

    const TotalSalesProductsQuery = await context.db.query(
        `
            SELECT
                current_value,
                previous_period_value,
                (current_value - previous_period_value) AS different_value,
                ROUND(
                    (current_value - previous_period_value)::numeric / NULLIF(previous_period_value, 0) * 100,
                    2
                ) AS growth_rate
            FROM
                (
                    SELECT
                        (
                            SELECT
                                SUM(oi.purchase_quantity) AS total_quantity
                            FROM
                                orders AS o
                                INNER JOIN order_items AS oi ON o.id = oi.order_id
                            WHERE
                                o.order_status = 'completed'
                                AND o.payment_status = 'paid'
                                AND o.shipping_status = 'delivered'
                                AND ${order_range}
                        ) AS current_value,
                        (
                            SELECT
                                SUM(oi.purchase_quantity) AS total_quantity
                            FROM
                                orders AS o
                                INNER JOIN order_items AS oi ON o.id = oi.order_id
                            WHERE
                                o.order_status = 'completed'
                                AND o.payment_status = 'paid'
                                AND o.shipping_status = 'delivered'
                                AND ${order_previousPeriodRange}
                        ) AS previous_period_value
                ) AS revenue
        `,
        [payload.startDate, payload.endDate],
    );

    const AverageProductPriceQuery = await context.db.query(
        `
            SELECT
                ROUND(current_value::numeric, 2) AS current_value,
                ROUND(previous_period_value::numeric, 2) AS previous_period_value,
                ROUND(
                    (current_value - previous_period_value)::numeric,
                    2
                ) AS different_value,
                ROUND(
                    (current_value - previous_period_value)::numeric / NULLIF(previous_period_value, 0) * 100,
                    2
                ) AS growth_rate
            FROM
                (
                    SELECT
                        (
                            SELECT
                                AVG(oi.total_amount) AS totalAmount
                            FROM
                                orders AS o
                                INNER JOIN order_items AS oi ON o.id = oi.order_id
                            WHERE
                                o.order_status = 'completed'
                                AND o.payment_status = 'paid'
                                AND o.shipping_status = 'delivered'
                                AND ${order_range}
                        ) AS current_value,
                        (
                            SELECT
                                AVG(oi.total_amount) AS totalAmount
                            FROM
                                orders AS o
                                INNER JOIN order_items AS oi ON o.id = oi.order_id
                            WHERE
                                o.order_status = 'completed'
                                AND o.payment_status = 'paid'
                                AND o.shipping_status = 'delivered'
                                AND ${order_previousPeriodRange}
                        ) AS previous_period_value
                ) AS revenue
        `,
        [payload.startDate, payload.endDate],
    );

    return {
        total_revenue: TotalRevenueQuery.rows[0],
        total_sales_products: TotalSalesProductsQuery.rows[0],
        average_product_price: AverageProductPriceQuery.rows[0],
    };
}


export async function fetchProductPerformance(payload: OverViewPayload, context: ServerContext) {
    const { order_range, order_previousPeriodRange } = getOrderItemCurrentDate()
    const productPerformanceQuery = await context.db.query(`
        WITH
            current_period AS (
                SELECT
                    oi.product_id,
                    oi.product_name,
                    oi.sku,
                    SUM(oi.total_amount) AS total_revenue,
                    SUM(oi.purchase_quantity) AS total_quantity
                FROM
                    orders AS o
                    INNER JOIN order_items AS oi ON o.id = oi.order_id
                WHERE
                    o.order_status = 'completed'
                    AND o.payment_status = 'paid'
                    AND o.shipping_status = 'delivered'
                    AND ${order_range}
                GROUP BY
                    oi.product_id,
                    oi.product_name,
                    oi.sku
            ),
            previous_period AS (
                SELECT
                    oi.product_id,
                    oi.product_name,
                    oi.sku,
                    SUM(oi.total_amount) AS total_revenue,
                    SUM(oi.purchase_quantity) AS total_quantity
                FROM
                    orders AS o
                    INNER JOIN order_items AS oi ON o.id = oi.order_id
                WHERE
                    o.order_status = 'completed'
                    AND o.payment_status = 'paid'
                    AND o.shipping_status = 'delivered'
                    AND ${order_previousPeriodRange}
                GROUP BY
                    oi.product_id,
                    oi.product_name,
                    oi.sku
            )
        SELECT
            cp.product_id,
            p.product_name,
            p.product_sku AS sku,
            p.product_image_url,
            cp.total_quantity AS current_quantity,
            COALESCE(pp.total_quantity, 0) AS previous_quantity,
            cp.total_revenue AS current_revenue,
            COALESCE(pp.total_revenue, 0) AS previous_revenue,
            ROUND(
                (cp.total_revenue - COALESCE(pp.total_revenue, 0))::numeric / NULLIF(pp.total_revenue, 0) * 100,
                2
            ) AS growth_rate,
            ROUND(
                cp.total_revenue::numeric / NULLIF(
                    (
                        SELECT
                            SUM(total_revenue)
                        FROM
                            current_period
                    ),
                    0
                ) * 100,
                2
            ) AS revenue_share
        FROM
            current_period AS cp
            LEFT JOIN previous_period AS pp ON cp.product_id = pp.product_id
            LEFT JOIN products AS p ON cp.product_id = p.id
        ORDER BY
            current_revenue DESC,
            cp.product_id ASC
        `,[payload.startDate,payload.endDate])
    return {
        result: productPerformanceQuery.rows
    }
}

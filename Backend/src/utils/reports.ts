import {
  OverViewPayload,
  ReportsDailyRevenuePayload,
} from "../type/reports/basic.js";
import { ServerContext } from "../type/admin-users/basic.js";
import { getOrdersResponse } from "../schema/orders/orders.type.js";
import { off } from "node:cluster";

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

export function getOrderItemCurrentDate(TABLE: string) {
  const start = `($1::timestamptz AT TIME ZONE 'Asia/Taipei')::date`;
  const end = `($2::timestamptz AT TIME ZONE 'Asia/Taipei')::date`;
  const periodDays = `(${end} - ${start} + 1)`;
  const previousPeriodStart = `(${start} - ${periodDays})`;
  const previousPeriodEnd = `(${start} - 1)`;

  const date_current_range = `
    (${start} IS NULL OR
        ${TABLE}.created_at >= (${start}::timestamp AT TIME ZONE 'Asia/Taipei'))
    AND
    (${end} IS NULL OR
       ${TABLE}.created_at < ((${end} + INTERVAL '1 day') AT TIME ZONE 'Asia/Taipei'))
`;
  const date_previousPeriodRange = `
    (${previousPeriodStart}::timestamptz IS NULL OR ${TABLE}.created_at >= (
            ${previousPeriodStart}::timestamp AT TIME ZONE 'Asia/Taipei'
        )) 
         AND
    (${previousPeriodEnd} IS NULL OR
        ${TABLE}.created_at < ((${previousPeriodEnd} + INTERVAL '1 day') AT TIME ZONE 'Asia/Taipei'))
        `;
  return { date_current_range, date_previousPeriodRange };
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
  payload: ReportsDailyRevenuePayload,
  context: ServerContext,
) {
  const { range } = getCurrentDate();
  const page = payload.page < 1 ? 1 : payload.page;
  const pageSize = payload.pageSize < 1 ? 4 : payload.pageSize;
  const offset = (page - 1) * payload.pageSize;
  const dailyRevenueQuery = await context.db.query(
    `
        WITH dates AS (
            SELECT generate_series(
                $1::date::timestamp,
                $2::date::timestamp,
                INTERVAL '1 day'
            )::date AS date
            ORDER BY date DESC
            LIMIT $3
            OFFSET $4
        )

        SELECT
            TO_CHAR(d.date, 'YYYY-MM-DD') AS date,
            COALESCE(SUM(o.total_amount), 0) AS revenue
        FROM dates AS d
        LEFT JOIN orders AS o
            ON o.created_at >= (
                d.date::timestamp AT TIME ZONE 'Asia/Taipei'
            )
            AND o.created_at < (
                (d.date + 1)::timestamp AT TIME ZONE 'Asia/Taipei'
            )
            AND o.payment_status = 'paid'
        GROUP BY d.date
        ORDER BY d.date DESC
        `,
    [payload.startDate, payload.endDate, pageSize, offset],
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
                    (current_value - previous_period_value)::numeric / NULLIF(previous_period_value, 0) * 100,
                    2
                ) AS growth_rate
            FROM
                (
                    SELECT
                        (
                            SELECT
                                ROUND(
                                    COUNT(*) FILTER (
                                        WHERE
                                            payment_status = 'refunded'
                                    )::numeric / NULLIF(
                                        COUNT(*) FILTER (
                                            WHERE
                                                payment_status IN ('paid', 'refunded')
                                        ),
                                        0
                                    ) * 100,
                                    2
                                )
                            FROM
                                orders
                            WHERE
                                ${range}
                        ) AS current_value,
                        (
                            SELECT
                                ROUND(
                                    COUNT(*) FILTER (
                                        WHERE
                                            payment_status = 'refunded'
                                    )::numeric / NULLIF(
                                        COUNT(*) FILTER (
                                            WHERE
                                                payment_status IN ('paid', 'refunded')
                                        ),
                                        0
                                    ) * 100,
                                    2
                                )
                            FROM
                                orders
                            WHERE
                                ${previousPeriodRange}
                        ) AS previous_period_value
                ) AS revenue
        `,
    [payload.startDate, payload.endDate],
  );

  const totalOrders = await context.db.query(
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
            (select COUNT(*) from orders where order_status='completed' and ${range}) as current_value ,
            (select COUNT(*) from orders where order_status='completed' and ${previousPeriodRange}) as previous_period_value
            ) AS revenue
                
        `,
    [payload.startDate, payload.endDate],
  );

  return {
    GrossRevenue: GrossRevenueQuery.rows[0],
    NetRevenue: NetRevenueQuery.rows[0],
    AverageOrderValue: AverageOrderValueQuery.rows[0],
    RefundRate: RefundRateQuery.rows[0],
    TotalOrders: totalOrders.rows[0],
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

export async function fetchProductPerformance(
  payload: ReportsDailyRevenuePayload,
  context: ServerContext,
) {
  const { date_current_range, date_previousPeriodRange } =
    getOrderItemCurrentDate("o");
  const page = payload.page < 1 ? 1 : payload.page;
  const pageSize = payload.pageSize < 1 ? 4 : payload.pageSize;
  const offset = (page - 1) * payload.pageSize;
  const productPerformanceQuery = await context.db.query(
    `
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
                    AND ${date_current_range}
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
                    AND ${date_previousPeriodRange}
                GROUP BY
                    oi.product_id,
                    oi.product_name,
                    oi.sku
            )
        SELECT
            cp.product_id,
            p.product_name,
            p.product_sku,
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
        LIMIT $3
        OFFSET $4
        `,
    [payload.startDate, payload.endDate, pageSize, offset],
  );
  const totalProductQuery = await context.db.query(
    `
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
                    AND ${date_current_range}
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
                    AND ${date_previousPeriodRange}
                GROUP BY
                    oi.product_id,
                    oi.product_name,
                    oi.sku
            )
        SELECT
            cp.product_id,
            p.product_name,
            p.product_sku,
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
        `,
    [payload.startDate, payload.endDate],
  );

  return {
    result: productPerformanceQuery.rows,
    total_products: totalProductQuery.rowCount,
  };
}

export async function fetchReportsCustomersOverviewKPI(
  payload: OverViewPayload,
  context: ServerContext,
) {
  const start = `($1::timestamptz AT TIME ZONE 'Asia/Taipei')::date`;
  const end = `($2::timestamptz AT TIME ZONE 'Asia/Taipei')::date`;
  const previousPeriodEnd = `(${start} - 1)`;
  const endDate = `
    (${end} IS NULL OR
        created_at < ((${end} + INTERVAL '1 day') AT TIME ZONE 'Asia/Taipei'))
`;
  const previousEndDate = `
    (${previousPeriodEnd} IS NULL OR
        created_at < ((${previousPeriodEnd} + INTERVAL '1 day') AT TIME ZONE 'Asia/Taipei'))
        `;
  const { range, previousPeriodRange } = getCurrentDate();

  const totalCustomersQuery = await context.db.query(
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
                            COUNT(*)
                        FROM
                            customers
                        WHERE
                            ${endDate}
                    ) AS current_value,
                    (
                        SELECT
                            COUNT(*)
                        FROM
                            customers
                        WHERE
                            ${previousEndDate}
                    ) AS previous_period_value
            ) AS revenue
        `,
    [payload.startDate, payload.endDate],
  );
  const newSignUpCostomersQuery = await context.db.query(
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
                            COUNT(*)
                        FROM
                            customers
                        WHERE
                            ${range}
                    ) AS current_value,
                    (
                        SELECT
                            COUNT(*)
                        FROM
                            customers
                        WHERE
                            ${previousPeriodRange}
                    ) AS previous_period_value
            ) AS revenue
        `,
    [payload.startDate, payload.endDate],
  );
  const returningCustomersQuery = await context.db.query(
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
                            COUNT(DISTINCT o.customer_id)
                        FROM
                            orders AS o
                        WHERE
                            o.order_status = 'completed'
                            AND o.payment_status = 'paid'
                            AND ${range}
                    ) AS current_value,
                    (
                        SELECT
                            COUNT(DISTINCT o.customer_id)
                        FROM
                            orders AS o
                        WHERE
                            o.order_status = 'completed'
                            AND o.payment_status = 'paid'
                            AND ${previousPeriodRange}
                    ) AS previous_period_value
            ) AS total_purchasing_customers
        `,
    [payload.startDate, payload.endDate],
  );
  const returningRateQuery = await context.db.query(
    `
        WITH
            current_returning_rate AS (
                SELECT DISTINCT
                    o.customer_id
                FROM
                    orders AS o
                WHERE
                    o.order_status = 'completed'
                    AND o.payment_status = 'paid'
                    AND ${range}
            ),
            previous_returning_rate AS (
                SELECT DISTINCT
                    o.customer_id
                FROM
                    orders AS o
                WHERE
                    o.order_status = 'completed'
                    AND o.payment_status = 'paid'
                    AND ${previousEndDate}
            )
        SELECT
            COUNT(*) AS returning_customers,
            (
                SELECT
                    COUNT(*)
                FROM
                    current_returning_rate
            ) AS purchasing_customers,
            ROUND(
                COUNT(*)::numeric / NULLIF(
                    (
                        SELECT
                            COUNT(*)
                        FROM
                            current_returning_rate
                    ),
                    0
                ) * 100,
                2
            ) AS returning_rate
        FROM
            current_returning_rate AS cr_r
            INNER JOIN previous_returning_rate AS pr_r ON cr_r.customer_id = pr_r.customer_id
        `,
    [payload.startDate, payload.endDate],
  );
  return {
    total_customers: totalCustomersQuery.rows[0],
    new_signup_customers: newSignUpCostomersQuery.rows[0],
    returning_customers: returningCustomersQuery.rows[0],
    repeat_purchase_rate: returningRateQuery.rows[0],
  };
}

export async function fetchReportsCustomersSegmentation(
  payload: OverViewPayload,
  context: ServerContext,
) {
  const start = `($1::timestamptz AT TIME ZONE 'Asia/Taipei')::date`;
  const end = `($1::timestamptz AT TIME ZONE 'Asia/Taipei')::date`;
  const endDate = `
    (${end} IS NULL OR
        created_at < ((${end} + INTERVAL '1 day') AT TIME ZONE 'Asia/Taipei'))
`;
  const customersSegmentationQuery = await context.db.query(
    `
        WITH
            current_orders AS (
                SELECT
                    o.customer_id,
                    COUNT(*) AS total_orders,
                    SUM(o.total_amount) AS total_price
                FROM
                    orders AS o
                WHERE
                    o.order_status = 'completed'
                    AND o.payment_status = 'paid'
                    AND ${endDate}
                GROUP BY
                    o.customer_id
            ),
            customer_segments AS (
                SELECT
                    customer_id,
                    total_orders,
                    total_price,
                    CASE
                        WHEN total_price >= 10000 THEN 'Platinum'
                        WHEN total_price >= 5000 THEN 'Gold'
                        WHEN total_price >= 1000 THEN 'Silver'
                        ELSE 'General'
                    END AS customer_level
                FROM
                    current_orders
            )
        SELECT
            customer_level,
            COUNT(*) AS customer_count,
            SUM(total_price) AS total_revenue,
            ROUND(
                COUNT(*)::numeric / NULLIF(
                    (
                        SELECT
                            COUNT(*)
                        FROM
                            customer_segments
                    ),
                    0
                ) * 100,
                2
            ) AS customer_share,
            ROUND(
                SUM(total_price)::numeric / NULLIF(
                    (
                        SELECT
                            SUM(total_price)
                        FROM
                            customer_segments
                    ),
                    0
                ) * 100,
                2
            ) AS revenue_share
        FROM
            customer_segments
        GROUP BY
            customer_level
        `,
    [payload.endDate],
  );
  const customersQuery = await context.db.query(
    `select COUNT(*) as total from customers where ${endDate}`,
    [payload.endDate],
  );
  const total_customer = customersSegmentationQuery.rows
    .map((item) => Number(item.customer_count))
    .reduce((a, b) => a + b);
  const differentTransactionHistory =
    customersQuery.rows[0].total - total_customer;
  return {
    result: customersSegmentationQuery.rows,
    no_transaction_history_customer_count: differentTransactionHistory,
  };
}

export async function fetchReportsCustomersAnalyzeConsumptionFrequency(
  payload: OverViewPayload,
  context: ServerContext,
) {
  const { range } = getCurrentDate();

  const averagePurchaseCountQuery = await context.db.query(
    `
        SELECT
            COUNT(*) AS total_orders,
            COUNT(DISTINCT o.customer_id) AS purchasing_customers,
            ROUND(
                COUNT(*)::numeric / NULLIF(COUNT(DISTINCT o.customer_id), 0),
                2
            ) AS average_purchase_frequency
        FROM
            orders AS o
        WHERE
            o.order_status = 'completed'
            AND o.payment_status = 'paid'
            AND o.shipping_status = 'delivered'
            AND ${range}
        `,
    [payload.startDate, payload.endDate],
  );

  const averageTransactionValueQuery = await context.db.query(
    `
        SELECT ROUND(AVG(total_amount),2) as average_total_price 
        FROM orders
        WHERE orders.order_status='completed'
        AND orders.payment_status='paid'
        AND ${range}  
        `,
    [payload.startDate, payload.endDate],
  );
  return {
    average_purchases_count:
      averagePurchaseCountQuery.rows[0].average_purchase_frequency,
    average_transaction_value:
      averageTransactionValueQuery.rows[0].average_total_price,
  };
}

export async function fetchConsumptionLevelTopCustomers(
  payload: OverViewPayload,
  context: ServerContext,
) {
  const { date_current_range } = getOrderItemCurrentDate("o");
  const consumptionLevelTopCustomersQuery = await context.db.query(
    `
        SELECT cu.id,cu.name,SUM(o.total_amount) as cumulative_spend_amount,COUNT(*)as total_orders
        FROM orders as o INNER JOIN customers as cu ON o.customer_id=cu.id
        WHERE o.order_status='completed'
        AND o.payment_status='paid'
        AND ${date_current_range} 
        GROUP BY cu.id,cu.name
        ORDER BY cumulative_spend_amount DESC
        LIMIT 5
        `,
    [payload.startDate, payload.endDate],
  );
  return {
    result: consumptionLevelTopCustomersQuery.rows,
  };
}

export async function fetchReportCustomersConversionRate(
  payload: OverViewPayload,
  context: ServerContext,
) {
  const { range } = getCurrentDate();
  const { date_current_range } = getOrderItemCurrentDate("o");
  const customer_range = getOrderItemCurrentDate("cu");
  const newSignupCustomersQuery = await context.db.query(
    `
        SELECT 
            COUNT(*) as new_signup_customers
        FROM customers
        WHERE ${range}
        `,
    [payload.startDate, payload.endDate],
  );
  const conversionCustomerQuery = await context.db.query(
    `
        SELECT COUNT(*) as returning_customers 
        FROM orders as o INNER JOIN customers as cu ON o.customer_id=cu.id 
        WHERE o.order_status='completed'
        AND o.payment_status='paid'
        AND ${date_current_range}
        AND ${customer_range.date_current_range}
        `,
    [payload.startDate, payload.endDate],
  );
  const returningRate = (
    (conversionCustomerQuery.rows[0].returning_customers /
      newSignupCustomersQuery.rows[0].new_signup_customers) *
    100
  ).toFixed(2);
  return {
    new_signup_customers: newSignupCustomersQuery.rows[0].new_signup_customers,
    returning_customers: conversionCustomerQuery.rows[0].returning_customers,
    retruning_rate: returningRate,
  };
}

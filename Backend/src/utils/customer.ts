import { ServerContext } from "../type/admin-users/basic.js";
import { fetchCustomerPayload, registerCustomerPayload, registerCustomerResponse, updateCustomerStatusPayload, updateCustomerStatusSchema } from "../type/customer/basic.js";
import bcrypt from 'bcrypt'

export async function registerCustomer(input: registerCustomerPayload, context: ServerContext): Promise<registerCustomerResponse> {

    const hashPassword = await bcrypt.hash(input.password, 10)
    const result = await context.db.query(`insert into customers (name,email,password,phone,status,created_at,updated_at) values($1,$2,$3,$4,$5,NOW(),NOW()) RETURNING id, name,email,phone,status,created_at,updated_at`, [input.name, input.email, hashPassword, input.phone, "Active"])
    console.log(result.rows)
    if (!result) {
        return {
            data: null,
            registerResult: false
        }
    }
    return {
        data: result.rows[0],
        registerResult: true

    }
}

export async function updateCustomerStatus(input: updateCustomerStatusPayload, context: ServerContext) {
    const verifyInput = await updateCustomerStatusSchema.safeParseAsync(input)
    if (!verifyInput.success) return verifyInput.error
    const result = await context.db.query(`update customers set status=$1,updated_at=NOW() where id=$2 returning *`, [input.status, input.id])
    return {
        data: result.rows[0]
    }
}


export async function fetchCustomers(input: fetchCustomerPayload, context: ServerContext) {
    const keyword = input.keyword ?? null
    const status = input.status === 'All' ? null : input.status
    const page = input.page > 0 ? input.page : 1
    const pageSize = input.pageSize > 0 ? input.pageSize : 1
    const offset = (page - 1) * input.pageSize
    const start = input.dateRange?.from
    const end = input.dateRange?.to
    const result = await context.db.query(`SELECT *
    FROM customers
    WHERE
      (
        $1::text IS NULL
        OR name ILIKE '%' || $1 || '%'
        OR email ILIKE '%' || $1 || '%'
        OR phone ILIKE '%' || $1 || '%'
      )
      AND (
        $2::text IS NULL
        OR status = $2
      )
       AND (
        $5::timestamptz IS NULL
        OR created_at >= $5
    )
    AND (
        $6::timestamptz IS NULL
        OR created_at < $6
    )
    ORDER BY created_at DESC
    LIMIT $3
    OFFSET $4`, [keyword, status, pageSize, offset, start, end])

    const totalCount = await context.db.query(`
        SELECT COUNT(*) AS total_count
            FROM customers
         WHERE
      (
        $1::text IS NULL
        OR name ILIKE '%' || $1 || '%'
        OR email ILIKE '%' || $1 || '%'
        OR phone ILIKE '%' || $1 || '%'
      )
      AND (
        $2::text IS NULL
        OR status = $2
      )
        AND (
        $3::timestamptz IS NULL
        OR created_at >= $3
    )
    AND (
        $4::timestamptz IS NULL
        OR created_at < $4
    )`, [keyword, status, start, end])

    console.log('count :', totalCount.rows[0].total_count)

    return {
        data: result.rows ?? [],
        totalCount: totalCount.rows[0].total_count
    }
}

export async function fetchCustomersStatistics(context: ServerContext) {
    const result = await context.db.query(`
        SELECT 
            COUNT(*) AS total_customers,

            COUNT(*) FILTER (
                WHERE status = 'active'
            ) AS active_customers,

            COUNT(*) FILTER (
                WHERE status = 'inactive'
            ) AS inactive_customers,

            COUNT(*) FILTER (
                WHERE (created_at AT TIME ZONE 'Asia/Taipei')::date
                    = (NOW() AT TIME ZONE 'Asia/Taipei')::date
            ) AS today_registered_customers
            FROM customers;    
    `)

    return {
        total_customers: result.rows[0].total_customers,
        active_customers: result.rows[0].active_customers,
        inactive_customers: result.rows[0].inactive_customers,
        today_registered_customers: result.rows[0].today_registered_customers
    }
}

export async function fetchCustomerById(id: string, context: ServerContext) {
    const result = await context.db.query(`SELECT id , name , email , phone , status , created_at,updated_at from customers where id=$1`, [id])
    return {
        result: result.rows[0]
    }
}
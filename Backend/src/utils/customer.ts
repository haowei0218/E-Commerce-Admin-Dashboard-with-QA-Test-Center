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
    const page = input.page > 0 ? input.page : 1
    const pageSize = input.pageSize > 0 ? input.pageSize : 1
    const offset = (page - 1) * input.pageSize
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
    ORDER BY created_at DESC
    LIMIT $3
    OFFSET $4`, [input.keyword, input.status, pageSize, offset])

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
      )`, [input.keyword, input.status])

    console.log('count :', totalCount.rows[0].total_count)

    return {
        data: result.rows ?? [],
        totalCount: totalCount.rows[0].total_count
    }
}
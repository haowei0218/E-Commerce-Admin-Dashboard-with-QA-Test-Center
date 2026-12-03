import { DateRange } from 'react-day-picker'
import { z } from 'zod'
export const customerStatus = z.enum(['Active', 'Inactive'])
export type CustomerStatus = z.infer<typeof customerStatus>

export const registerCustomerSchema = z.object({
    name: z.string(),
    email: z.email().nonempty(),
    password: z.string().trim().min(1),
    phone: z.string(),
    status: customerStatus,

})
export const registerCustomerResponseSchema = z.object({
    data: z.object({
        id: z.string().min(1).max(30),
        name: z.string().min(1).max(100),
        password: z.string().min(1).max(100),
        email: z.email(),
        phone: z.string().min(1).max(50),
        status: customerStatus,
        created_at: z.string(),
        updated_at: z.string()
    }),
    registerResult: z.boolean(),
})

export const updateCustomerStatusSchema = z.object({
    status: customerStatus,
    id: z.string().trim().min(1).max(100)
})

export type fetchCustomerPayload = {
    status: CustomerStatus | "All"
    keyword: string
    page: number
    pageSize: number
    dateRange?: DateRange | undefined
}

export type fetchCustomersResponse = {
    getCustomers: {
        data: [customer]
        totalCount: number
    }
}

export type customer = {
    id: string
    name: string
    password: string
    email: string
    phone: string
    status: CustomerStatus
    created_at: string
    updated_at: string
}

export type fetchCustomersStatisticsResponse = {
    getCustomersStatistics: {
        total_customers: number,
        active_customers: number,
        inactive_customers: number
        today_registered_customers: number
    }
}

export type fetchCustomerByIdResponse = {
    getCustomerById: {
        result: customer
    }
}

export type registerCustomerPayload = z.infer<typeof registerCustomerSchema>
export type registerCustomerResponse = z.infer<typeof registerCustomerResponseSchema | null>
export type updateCustomerStatusPayload = z.infer<typeof updateCustomerStatusSchema>


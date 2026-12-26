export type KPIBasicPointer = {
    current_value: number
    previous_period_value: number
    different_value: number
    growth_rate: number
}

export type OverViewPayload = {
    startDate: string
    endDate: string
}

export type ReportsDailyRevenuePayload = {
    startDate: string
    endDate: string
    page:number
    pageSize:number
}



export type OverViewResponse = {
    NetRevenue: KPIBasicPointer
    TotalOrders: KPIBasicPointer
    AverageOrderValue: KPIBasicPointer
    NewCustomers: KPIBasicPointer
}


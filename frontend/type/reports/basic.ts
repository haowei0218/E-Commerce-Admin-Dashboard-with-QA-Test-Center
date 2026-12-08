export type KPIBasicPointer = {
    current_value: number
    previous_period_value: number
    different_value: number
    growth_rate: number
}

export type OverViewPayload = {
    startDate: string | undefined
    endDate: string | undefined
}

export type OverViewResponse = {
    getReportOverView: {
        NetRevenue: KPIBasicPointer
        TotalOrders: KPIBasicPointer
        AverageOrderValue: KPIBasicPointer
        NewCustomers: KPIBasicPointer
    }

}
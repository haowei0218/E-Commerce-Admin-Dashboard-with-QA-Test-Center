import { gql } from "graphql-tag";
import { mergeTypeDefs } from "@graphql-tools/merge";



export const OverViewPayload = gql`
    input OverViewPayload {
        startDate:String
        endDate:String
    }
`

export const KPIBasicPointer = gql`
    type KPIBasicPointer{
        current_value: Float
        previous_period_value: Float
        different_value: Float
        growth_rate: Float
    }
`

export const OverViewResponse = gql`
    type OverViewResponse {
        NetRevenue:KPIBasicPointer
        TotalOrders:KPIBasicPointer
        AverageOrderValue:KPIBasicPointer
        NewCustomers:KPIBasicPointer
    }

`

export const MergeReportsTypeDefs = mergeTypeDefs([OverViewPayload, KPIBasicPointer, OverViewResponse])
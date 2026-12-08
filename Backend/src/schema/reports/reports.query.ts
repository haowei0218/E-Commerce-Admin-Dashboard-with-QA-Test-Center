import { gql } from "graphql-tag";
import { OverViewResponse, OverViewPayload } from "./reports.type.js";
export const ReportsQuery = gql`
    ${OverViewResponse}
    ${OverViewPayload}
    type Query {
        getReportOverView(input:OverViewPayload):OverViewResponse
    }
`
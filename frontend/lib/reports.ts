import { OverViewPayload } from "@/type/reports/basic";
import { Response } from "@/type/api.response.type";
import { fetchAPI } from "./api-hook";
import { apiUrl } from "./utils";
import { GET_REPORTS_OVERVIEW } from "@/graphql/reports";


export async function fetchReportsOverView(payload: OverViewPayload): Promise<Response['GetReportsOverView']> {
    const result = await fetchAPI<'GetReportsOverView'>(apiUrl, GET_REPORTS_OVERVIEW, { input: payload })
    return result
}
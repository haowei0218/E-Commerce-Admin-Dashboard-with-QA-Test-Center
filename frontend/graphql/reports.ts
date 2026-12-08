import { gql } from "@apollo/client";

export const GET_REPORTS_OVERVIEW = /* GraphQL */`
query getReportOverView($input: OverViewPayload) {
  getReportOverView(input: $input) {
    NetRevenue {
      current_value
      previous_period_value
      
      growth_rate
      different_value
    }
    TotalOrders {
      current_value
      previous_period_value
      
      growth_rate
      different_value
    }
    AverageOrderValue {
      current_value
      previous_period_value
      
      growth_rate
      different_value
    }
    NewCustomers {
      current_value
      previous_period_value
      
      growth_rate
      different_value
    }
  }
}
`
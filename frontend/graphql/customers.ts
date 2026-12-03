export const GET_CUSTOMERS = /* GraphQL */`
query GetCustomers($input: FetchCustomersPayload) {
  getCustomers(input: $input) {
    data {
      id
      name
      password
      email
      phone
      status
      created_at
      updated_at
    }
    totalCount
  }
}
`
export const GET_CUSTOMERS_STATISTICS = /* GraphQL */`
query GetCustomersStatistics {
  getCustomersStatistics {
    total_customers
    active_customers
    inactive_customers
    today_registered_customers
  }
}
`

export const GET_CUSTOMER_BY_ID = /* GraphQL */`
query GetCustomerById($id: String) {
  getCustomerById(id: $id) {
    result {
      id
      name
      password
      email
      phone
      status
      created_at
      updated_at
    }
  }
}


`
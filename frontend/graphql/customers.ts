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
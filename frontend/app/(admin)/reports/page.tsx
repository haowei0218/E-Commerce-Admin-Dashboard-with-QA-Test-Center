'use client'
import { PageBaiscStyle } from "@/app/style"
import PageTitle from "@/components/ui/PageTitle"
import { ExportButton } from "@/components/Button"
import { exportCSV } from "@/lib/utils"
import { useState } from "react"
import { DateRange } from "react-day-picker"
import { DatePickerWithRange } from "./components/DatePicker"
import { startOfMonth, endOfMonth, subMonths, addMonths, startOfDay } from "date-fns"
import { useQuery, useQueries } from "@tanstack/react-query"
import { fetchOrderPerformance, fetchReportsCustomersAnalyze, fetchReportsCustomersConversionRate, fetchReportsCustomerSegmentation, fetchReportsCustomersOverview, fetchReportsDailyRevenue, fetchReportsOrderStatusSummary, fetchReportsOverView, fetchReportsSalesOverView, fetchReportsTopProducts } from "@/lib/reports"

type ReportLabel = 'Overview' | 'Sales' | 'Orders' | 'Products' | 'Customers'
const Labels: ReportLabel[] = ['Overview', 'Sales', 'Orders', 'Products', 'Customers']

export default function Reports() {
  const [today] = useState(() => startOfDay(new Date()))
  const startDateOfMonth = startOfMonth(today)
  const endDateOfMonth = today
  const [date, setDate] = useState<DateRange | undefined>({ from: startDateOfMonth, to: endDateOfMonth })
  const [label, setLabel] = useState<ReportLabel>('Overview')

  const queryOptions = {
    staleTime: Infinity,
    gcTime: Infinity,
    refetchOnWindowFocus: false,
    refetchOnMount: false,
    refetchOnReconnect: false,
    retry: false,
  }

  /**報表總攬 */
  const reportsOverViewQuery = useQuery({
    queryKey: ['reports-overview', date],
    queryFn: () => fetchReportsOverView({ startDate: date?.from?.toISOString(), endDate: date?.to?.toISOString() }),
    ...queryOptions
  })

  /**統計所有訂單狀態 */
  const reportsOrderStatusSummaryQuery = useQuery({
    queryKey: ['reports-order-status-summary', date],
    queryFn: () => fetchReportsOrderStatusSummary({ startDate: date?.from?.toISOString(), endDate: date?.to?.toISOString() }),
    ...queryOptions
  })

  /**銷售榜Top5產品*/
  const reportsTopProductsQuery = useQuery({
    queryKey: ['reports-top-products', date],
    queryFn: () => fetchReportsTopProducts({ startDate: date?.from?.toISOString(), endDate: date?.to?.toISOString() }),
    ...queryOptions
  })


  /**近30天內數據 每天銷售額*/
  const reportsDailyRevenueQuery = useQuery({
    queryKey: ['reports-daily-revenue', date],
    queryFn: () => fetchReportsDailyRevenue({ startDate: date?.from?.toISOString(), endDate: date?.to?.toISOString() }),
    ...queryOptions
  })


  /**銷售數據統計卡片 API */
  const reportsSalesOverViewQuery = useQuery({
    queryKey: ['reports-sales-overview', date],
    queryFn: () => fetchReportsSalesOverView({ startDate: date?.from?.toISOString(), endDate: date?.to?.toISOString() }),
    ...queryOptions
  })



  /**近兩季的數據 */
  const currentComparisonStartDate = subMonths(new Date(), 3).toISOString()
  const CurrentComparisonQuery = useQuery({
    queryKey: ['reports-sales-overview', date],
    queryFn: () => fetchReportsSalesOverView({ startDate: currentComparisonStartDate, endDate: date?.from?.toISOString() }),
    ...queryOptions
  })

  const previousComparisonStartDate = subMonths(new Date(), 6).toISOString()
  const PreviousComparisonQuery = useQuery({
    queryKey: ['reports-sales-overview', date],
    queryFn: () => fetchReportsSalesOverView({ startDate: previousComparisonStartDate, endDate: currentComparisonStartDate }),
    ...queryOptions
  })


  /**近四個月的銷售數據 */
  const fourMonthsSalesQueries = useQueries({
    queries: Array.from({ length: 4 }, (_, index) => {
      const month = subMonths(today, index)
      const startDate = startOfMonth(month).toISOString()
      const endDate = (
        index === 0
          ? today
          : startOfMonth(addMonths(month, 1))
      ).toISOString()

      return {
        ...queryOptions,
        queryKey: [
          'reports-sales-overview',
          startDate,
          endDate
        ],
        queryFn: () => fetchReportsSalesOverView({
          startDate,
          endDate
        })
      }
    }),
    ...queryOptions
  })
  const fourMonthsSalesData = fourMonthsSalesQueries.map(
    query => query.data
  )

  /**Orders數量統計 */
  const orderPerformanceQuery = useQuery({
    queryKey: ['reports-sales-orders-performance', date],
    queryFn: () => fetchOrderPerformance({ startDate: date?.from?.toISOString(), endDate: date?.to?.toISOString() }),
    ...queryOptions
  })


  /**客戶報表總覽*/
  const customersKPIQuery = useQuery({
    queryKey: ['reports-customers-overview', date],
    queryFn: () => fetchReportsCustomersOverview({ startDate: date?.from?.toISOString(), endDate: date?.to?.toISOString() }),
    ...queryOptions
  })

  /**客戶分群報表*/
  const customersSegmentationQuery = useQuery({
    queryKey: ['reports-customers-segmentation', date],
    queryFn: () => fetchReportsCustomerSegmentation({ startDate: date?.from?.toISOString(), endDate: date?.to?.toISOString() }),
    ...queryOptions
  })

  /**客戶行為分析*/
  const customersAnalyzeQuery = useQuery({
    queryKey: ['reports-customers-analyze', date],
    queryFn: () => fetchReportsCustomersAnalyze({ startDate: date?.from?.toISOString(), endDate: date?.to?.toISOString() }),
    ...queryOptions
  })


  /**近四個月的客戶回購率 */
  const fourMonthsCustomersConversionRateQueries = useQueries({
    queries: Array.from({ length: 4 }, (_, index) => {
      const month = subMonths(today, index)
      const startDate = startOfMonth(month).toISOString()
      const endDate = (
        index === 0
          ? today
          : startOfMonth(addMonths(month, 1))
      ).toISOString()

      return {
        ...queryOptions,
        queryKey: [
          'reports-custoemrs-conversion-rate',
          startDate,
          endDate
        ],
        queryFn: () => fetchReportsCustomersConversionRate({
          startDate,
          endDate
        })
      }
    }),
    ...queryOptions
  })
  const fourMonthsCustomersConversionRate = fourMonthsCustomersConversionRateQueries.map(
    query => query.data
  )



  return (
    <div className={PageBaiscStyle}>
      <div className='m-auto py-5'>
        <PageTitle
          children={
            <div className='flex gap-2 items-center'>
              <DatePickerWithRange date={date} dateController={setDate} />
              <ExportButton exportFn={() => console.log('this is report page export csv function')} />
            </div>
          }
          mainTitle='Reports'
          subTitle='Business performance across sales, orders, products and customers.'
        />
      </div>

      <div className="border-b border-b-gray-200 px-1 flex gap-10">
        {
          Labels.map((Label: ReportLabel) =>
            <button key={Label} className="font-bold text-gray-700 text-lg hover:text-blue-600 hover:border-b-2 hover:border-b-blue-600 p-2" onClick={() => setLabel(Label)}>
              {Label}
            </button>)
        }
      </div>
    </div>
  )
}

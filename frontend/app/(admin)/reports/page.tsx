'use client'
import { PageBaiscStyle } from "@/app/style"
import PageTitle from "@/components/ui/PageTitle"
import { ExportButton } from "@/components/Button"
import { exportCSV } from "@/lib/utils"
import { useState } from "react"
import { DateRange } from "react-day-picker"
import { DatePickerWithRange } from "./components/DatePicker"
import { startOfMonth, endOfMonth } from "date-fns"
import { useQuery } from "@tanstack/react-query"
import { fetchReportsOverView } from "@/lib/reports"

type ReportLabel = 'Overview' | 'Sales' | 'Orders' | 'Products' | 'Customers'
const Labels: ReportLabel[] = ['Overview', 'Sales', 'Orders', 'Products', 'Customers']

export default function Reports() {
  const today = new Date()
  const startDateOfMonth = startOfMonth(today)
  const endDateOfMonth = today
  const [date, setDate] = useState<DateRange | undefined>({ from: startDateOfMonth, to: endDateOfMonth })
  const [label, setLabel] = useState<ReportLabel>('Overview')

  const reportsOverViewQuery = useQuery({
    queryKey: ['reports-overview'],
    queryFn: () => fetchReportsOverView({ startDate: date?.from?.toISOString(), endDate: date?.to?.toISOString() })
  })

  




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

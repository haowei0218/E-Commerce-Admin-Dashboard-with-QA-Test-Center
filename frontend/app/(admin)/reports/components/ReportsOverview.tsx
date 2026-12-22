import { PageBaiscStyle } from "@/app/style"
import PageTitle from "@/components/ui/PageTitle"
import { ExportButton } from "@/components/Button"
import { exportCSV, formatDate } from "@/lib/utils"
import { useState } from "react"
import { DateRange } from "react-day-picker"
import { DatePickerWithRange } from "./DatePicker"
import { startOfMonth, endOfMonth, subMonths, addMonths, startOfDay, addDays, subDays, differenceInCalendarDays } from "date-fns"
import { useQuery, useQueries } from "@tanstack/react-query"
import { fetchOrderPerformance, fetchReportsCustomersAnalyze, fetchReportsCustomersConversionRate, fetchReportsCustomerSegmentation, fetchReportsCustomersOverview, fetchReportsDailyRevenue, fetchReportsOrderStatusSummary, fetchReportsOverView, fetchReportsSalesOverView, fetchReportsTopProducts } from "@/lib/reports"
import Image from "next/image"
import { queryOptions } from "@/lib/api-hook"
import { Dispatch, SetStateAction } from "react"
// orverview imports
import { FaCoins } from "react-icons/fa";
import { AiOutlineShoppingCart } from "react-icons/ai";
import { FaTag } from "react-icons/fa6";
import { HiUsers } from "react-icons/hi";
import { RiLoopRightFill } from "react-icons/ri";
import { Skeleton } from "@/components/ui/skeleton"
import { ReportsKPICard } from "./KPICard"
import { dailyRevenue, topProduct } from "@/type/reports/basic"
import UsePagination from "@/components/Pagination"

export function DailyRevenueTable({ dailyRevenueList, prev, next, totalCount, page, pageController }: { dailyRevenueList: dailyRevenue[] | undefined, prev: number, next: number, totalCount: number, page: number, pageController: Dispatch<SetStateAction<number>> }) {
    return <div className="p-3 bg-white rounded-lg">
        <div className="flex w-full justify-between">
            <h1 className="text-black font-bold text-xl">
                Daily Revenue Of 30 Days
            </h1>
        </div>

        <table className="w-full mt-3 table-fixed text-sm">
            <thead className="bg-gray-100 text-gray-700">
                <tr>
                    <th className="p-3 text-left rounded-l-lg">
                        Date
                    </th>
                    <th className="p-3 text-left rounded-r-lg">
                        Revenue
                    </th>
                </tr>
            </thead>
            <tbody>
                {!dailyRevenueList && Array.from({ length: 4 }, (_, index) => {
                    return (
                        <tr
                            key={index}
                            className="border-b border-gray-200 w-full"
                        >
                            <td className="p-3 align-middle ">
                                載入日期中....
                            </td>

                            <td className="p-3 text-left font-bold">
                                NTD$ -----
                            </td>
                        </tr>
                    )
                })
                }
                {dailyRevenueList?.map((data: dailyRevenue) => (
                    <tr
                        key={data.date}
                        className="border-b border-gray-200 w-full"
                    >
                        <td className="p-3 align-middle ">
                            {formatDate(data.date)}
                        </td>

                        <td className="p-3 text-left font-bold">
                            NTD$ {data.revenue}
                        </td>
                    </tr>
                ))}
            </tbody>
        </table>

        <div className='flex justify-between items-center w-full mt-5'>
            <p className='text-lg text-gray-500 font-bold'>
                Showing {prev} - {next} of {totalCount} Result
            </p>
            <UsePagination totalPage={totalCount} PAGE={page} setPageFn={pageController} />
        </div>
    </div>
}

export default function ReportsOverview({ dateRange, page, pageController, today }: { dateRange: DateRange | undefined, page: number, pageController: Dispatch<SetStateAction<number>>, today: Date }) {
    const startDateOfMonth = startOfMonth(today)
    const endDateOfMonth = today
    /**報表總攬 */
    const reportsOverViewQuery = useQuery({
        queryKey: ['reports-overview', dateRange],
        queryFn: () => fetchReportsOverView({ startDate: dateRange?.from?.toISOString(), endDate: dateRange?.to?.toISOString() }),
        ...queryOptions
    })

    const reportsOverview = reportsOverViewQuery.data?.getReportsOverView
    const netRevenue = reportsOverview?.NetRevenue
    const totalOrders = reportsOverview?.TotalOrders
    const averageOrderValue = reportsOverview?.AverageOrderValue
    const newCustomers = reportsOverview?.NewCustomers
    const cardList = [
        {
            icon: <FaCoins />,
            title: "Net Revenue",
            data: { current_value: netRevenue?.current_value, rate: netRevenue?.growth_rate },
            backgroundColor: "text-blue-100 bg-blue-500"
        },
        {
            icon: <AiOutlineShoppingCart />,
            title: "Total Orders",
            data: { current_value: totalOrders?.current_value, rate: totalOrders?.growth_rate },
            backgroundColor: "text-purple-100 bg-purple-500"
        },
        {
            icon: <FaTag />,
            title: "Average Orders Value",
            data: { current_value: averageOrderValue?.current_value, rate: averageOrderValue?.growth_rate },
            backgroundColor: "text-yellow-100 bg-yellow-500"
        },
        {
            icon: <HiUsers />,
            title: "New Customers",
            data: { current_value: newCustomers?.current_value, rate: newCustomers?.growth_rate },
            backgroundColor: "text-green-100 bg-green-500"
        }
    ]

    /**統計所有訂單狀態 */
    const reportsOrderStatusSummaryQuery = useQuery({
        queryKey: ['reports-order-status-summary', dateRange],
        queryFn: () => fetchReportsOrderStatusSummary({ startDate: dateRange?.from?.toISOString(), endDate: dateRange?.to?.toISOString() }),
        ...queryOptions
    })

    const reportsOrderStatusSummary = reportsOrderStatusSummaryQuery.data?.getReportsOrderStatusSummary
    const totalOrdersSum = reportsOrderStatusSummary && [reportsOrderStatusSummary?.completed_orders.value, reportsOrderStatusSummary?.processing_orders.value, reportsOrderStatusSummary?.pending_orders.value, reportsOrderStatusSummary?.cancelled_orders.value].reduce((total, sum) => total += sum, 0)
    const totalOrdersShareSum = reportsOrderStatusSummary && [reportsOrderStatusSummary?.completed_orders.share_value, reportsOrderStatusSummary?.processing_orders.share_value, reportsOrderStatusSummary?.pending_orders.share_value, reportsOrderStatusSummary?.cancelled_orders.share_value].reduce((total, sum) => total += sum, 0)
    const orderStatusList = [
        {
            label: "Completed",
            data: reportsOrderStatusSummary?.completed_orders,
            style: "text-green-700 bg-green-100",
        },
        {
            label: "Processing",
            data: reportsOrderStatusSummary?.processing_orders,
            style: "text-blue-700 bg-blue-100",
        },
        {
            label: "Pending",
            data: reportsOrderStatusSummary?.pending_orders,
            style: "text-yellow-700 bg-yellow-100",
        },
        {
            label: "Cancelled",
            data: reportsOrderStatusSummary?.cancelled_orders,
            style: "text-red-700 bg-red-100",
        },
    ]
    /**銷售榜Top5產品*/
    const reportsTopProductsQuery = useQuery({
        queryKey: ['reports-top-products', dateRange],
        queryFn: () => fetchReportsTopProducts({ startDate: dateRange?.from?.toISOString(), endDate: dateRange?.to?.toISOString() }),
        ...queryOptions
    })

    const reportsTopProducts = reportsTopProductsQuery.data?.getReportsTopProducts.result


    /**近30天內數據 每天銷售額*/
    const reportsDailyRevenueQuery = useQuery({
        queryKey: ['reports-daily-revenue', dateRange, page],
        queryFn: () => fetchReportsDailyRevenue({ startDate: formatDate(subDays(endDateOfMonth, 30)), endDate: dateRange?.to?.toISOString(), page: page, pageSize: 4 }),
        ...queryOptions
    })

    const reportsDailyRevenue = reportsDailyRevenueQuery.data?.getReportsDailyRevenue.result
    const PAGE_SIZE = 4
    const totalCount = 30
    const totalPage = Math.ceil((30 / 4))
    const prevPageNumber = page * PAGE_SIZE - (PAGE_SIZE - 1) <= 0 ? 0 : page * PAGE_SIZE - (PAGE_SIZE - 1)
    const nextPageNumber = page * PAGE_SIZE > totalCount ? totalCount : page * PAGE_SIZE
    return <>
        <ReportsKPICard cardList={cardList} />
        <div className="mt-5 gap-4 flex w-full">
            <div className="p-3 bg-white rounded-lg">
                <h1 className="text-black font-bold text-xl">
                    Order Status Summary
                </h1>

                <table className="w-full mt-3 table-fixed text-sm">
                    <thead className="bg-gray-100 text-gray-700">
                        <tr>
                            <th className="p-3 text-left rounded-l-lg">
                                Order Status
                            </th>
                            <th className="p-3 text-center">
                                Orders
                            </th>
                            <th className="p-3 text-center rounded-r-lg">
                                Share
                            </th>
                        </tr>
                    </thead>

                    <tbody>
                        {orderStatusList.map(({ label, data, style }) => (
                            <tr
                                key={label}
                                className="border-b border-gray-200"
                            >
                                <td className="p-3 align-middle">
                                    <span
                                        className={`inline-block w-25 px-2 py-1 rounded-lg text-center font-bold ${style}`}
                                    >
                                        {label}
                                    </span>
                                </td>

                                <td className="p-3 text-center font-bold">
                                    {data?.value ?? 0}
                                </td>

                                <td className="p-3 text-center font-bold">
                                    {data?.share_value ?? 0}%
                                </td>
                            </tr>
                        ))}
                    </tbody>

                    <tfoot className="bg-gray-100 text-gray-700 font-bold">
                        <tr>
                            <td className="p-3 rounded-l-lg">Total</td>
                            <td className="p-3 text-center">
                                {totalOrdersSum}
                            </td>
                            <td className="p-3 text-center rounded-r-lg">
                                {totalOrdersShareSum}%
                            </td>
                        </tr>
                    </tfoot>
                </table>
            </div>
            <div className="p-3 bg-white rounded-lg">
                <h1 className="text-black font-bold text-xl">
                    Top5 Selling Products
                </h1>

                <table className="w-full mt-3 table-fixed text-sm">
                    <thead className="bg-gray-100 text-gray-700">
                        <tr>
                            <th className="p-3 text-left rounded-l-lg">
                                #
                            </th>
                            <th className="p-3 text-left ">
                                Product
                            </th>
                            <th className="p-3 text-center">
                                Quantity Sold
                            </th>
                            <th className="p-3 text-center rounded-r-lg">
                                Revenue
                            </th>
                        </tr>
                    </thead>

                    <tbody>
                        {reportsTopProducts?.map((data: topProduct, index) => (
                            <tr
                                key={data.product_id}
                                className="border-b border-gray-200"

                            >
                                <td className="p-3 align-middle">
                                    {index + 1}
                                </td>
                                <td className="p-3 align-middle gap-2">
                                    {data.product_name}
                                </td>

                                <td className="p-3 text-center font-bold">
                                    {data?.total_quantity ?? 0}
                                </td>

                                <td className="pl-16 align-middle text-left font-bold">
                                    NTD$ {data?.total_price ?? 0}
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
        <div className="mt-5 gap-4 flex w-full">
            <DailyRevenueTable dailyRevenueList={reportsDailyRevenue} page={page} pageController={pageController} prev={prevPageNumber} next={nextPageNumber} totalCount={totalPage} />
        </div>
    </>
}

import { ReportsKPICard } from "./KPICard";
import { card } from "../type";
import { fetchReportsSalesOverView, fetchOrderPerformance } from "@/lib/reports";
import { queryOptions } from "@/lib/api-hook";
import { dataTagErrorSymbol, useQuery } from "@tanstack/react-query";
import { DateRange } from "react-day-picker";
import { Dispatch, SetStateAction } from "react";
import { subMonths, addDays, startOfDay, startOfMonth, addMonths } from "date-fns";
import { KPIBasicPointer } from "@/type/reports/basic";
import { FaCoins } from "react-icons/fa";
import { FaTag } from "react-icons/fa6";
import { FaWallet } from "react-icons/fa";
import { RiLoopLeftFill } from "react-icons/ri";
import { FaArrowTrendUp } from "react-icons/fa6";
import { FaArrowTrendDown } from "react-icons/fa6";
import { currencyFormatter } from "@/lib/utils";
import { useQueries } from "@tanstack/react-query";
import { CiShoppingCart } from "react-icons/ci";
import { CiCircleCheck } from "react-icons/ci";
import { MdCancel } from "react-icons/md";
import { IoTime } from "react-icons/io5";

export default function ReportsSales({ dateRange, page, pageController, today }: { dateRange: DateRange | undefined, page: number, pageController: Dispatch<SetStateAction<number>>, today: Date }) {

    /**銷售數據統計卡片 API */
    const reportsSalesOverViewQuery = useQuery({
        queryKey: ['reports-sales-overview', dateRange],
        queryFn: () => fetchReportsSalesOverView({ startDate: dateRange?.from?.toISOString(), endDate: dateRange?.to?.toISOString() }),
        ...queryOptions
    })

    const reportsSalesOverview = reportsSalesOverViewQuery.data?.getReportsSalesOverView
    const netRevenue = reportsSalesOverview?.NetRevenue
    const grossRevenue = reportsSalesOverview?.GrossRevenue
    const averageOrderValue = reportsSalesOverview?.AverageOrderValue
    const refundRate = reportsSalesOverview?.RefundRate

    /**近兩季的數據 */

    const currentComparisonStartDate = subMonths(today, 3).toISOString()
    const currentComparisonEndDate = dateRange?.to?.toISOString()
    const CurrentComparisonQuery = useQuery({
        queryKey: ['current-comparison-reports-sales-overview', currentComparisonStartDate, currentComparisonEndDate],
        queryFn: () => fetchReportsSalesOverView({ startDate: currentComparisonStartDate, endDate: currentComparisonEndDate }),
        ...queryOptions
    })

    const previousComparisonStartDate = subMonths(today, 6).toISOString()
    const PreviousComparisonQuery = useQuery({
        queryKey: ['previous-reports-sales-overview', previousComparisonStartDate],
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
        query => query.data?.getReportsSalesOverView
    )

    /**Orders數量統計 */
    const orderPerformanceQuery = useQuery({
        queryKey: ['reports-sales-orders-performance', dateRange],
        queryFn: () => fetchOrderPerformance({ startDate: dateRange?.from?.toISOString(), endDate: dateRange?.to?.toISOString() }),
        ...queryOptions
    })
    const orderPerformance = orderPerformanceQuery.data?.getReportsOrderPerformance

    const currentComparison = CurrentComparisonQuery.data?.getReportsSalesOverView
    const previousComparison = PreviousComparisonQuery.data?.getReportsSalesOverView
    const comparisonList = [{ startDate: currentComparisonStartDate, endDate: currentComparisonEndDate, result: currentComparison, title: "Current Period" }, { startDate: previousComparisonStartDate, endDate: currentComparisonStartDate, result: previousComparison, title: "Previous Period" }]
    const netRevenueChange = currentComparison && previousComparison && (((Number(currentComparison?.NetRevenue.current_value) - Number(previousComparison?.NetRevenue.current_value)) / Number(previousComparison?.NetRevenue.current_value)) * 100).toFixed(2)
    const netRevenueDifferent = currentComparison && previousComparison && Number(currentComparison?.NetRevenue.current_value) - Number(previousComparison?.NetRevenue.current_value)
    type comparsionData = {
        startDate: string
        endDate: string | undefined
        result: {
            GrossRevenue: KPIBasicPointer;
            NetRevenue: KPIBasicPointer;
            AverageOrderValue: KPIBasicPointer;
            RefundRate: KPIBasicPointer;
            TotalOrders: KPIBasicPointer
        } | undefined,
        title: string
    }

    type salesData = {
        GrossRevenue: KPIBasicPointer;
        NetRevenue: KPIBasicPointer;
        AverageOrderValue: KPIBasicPointer;
        RefundRate: KPIBasicPointer;
        TotalOrders: KPIBasicPointer
    } | undefined

    const cardList = [
        {
            icon: <FaCoins />,
            title: "Gross Revenue",
            data: { current_value: grossRevenue?.current_value, rate: grossRevenue?.growth_rate },
            backgroundColor: "text-green-100 bg-green-500"
        },
        {
            icon: <FaWallet />,
            title: "Net Revenue",
            data: { current_value: netRevenue?.current_value, rate: netRevenue?.growth_rate },
            backgroundColor: "text-blue-100 bg-blue-500"
        },
        {
            icon: <FaTag />,
            title: "Average Orders Value",
            data: { current_value: averageOrderValue?.current_value, rate: averageOrderValue?.growth_rate },
            backgroundColor: "text-purple-100 bg-purple-500"
        },
        {
            icon: <RiLoopLeftFill />,
            title: "Revenue Count",
            data: { current_value: refundRate?.current_value, rate: refundRate?.growth_rate },
            backgroundColor: "text-red-100 bg-red-500"
        }
    ]

    const orderPerformanceList = [
        {
            title: "Total Orders",
            icon: <CiShoppingCart />,
            iconStyle: 'bg-blue-100 text-blue-500',
            subTitle: 'vs. previous period',
            current_value: orderPerformance?.total_orders.current_value ?? 0,
            growth_rate: orderPerformance?.total_orders.growth_rate

        },
        {
            title: "Completed Orders",
            icon: <CiCircleCheck />,
            iconStyle: 'bg-green-100 text-green-500',
            subTitle: 'vs. previous period',
            current_value: orderPerformance?.completed_orders.current_value ?? 0,
            growth_rate: orderPerformance?.completed_orders.growth_rate ?? 0

        },

        {
            title: "Cancelled Orders",
            icon: <MdCancel />,
            iconStyle: 'bg-red-100 text-red-500',
            subTitle: 'vs. previous period',
            current_value: orderPerformance?.cancelled_orders.current_value ?? 0,
            growth_rate: orderPerformance?.cancelled_orders.growth_rate ?? 0

        },
        {
            title: "Average Fulfillment Time",
            icon: <IoTime />,
            iconStyle: 'bg-blue-100 text-blue-500',
            subTitle: 'vs. previous period',
            current_value: orderPerformance?.average_fulfillment_time.current_value ?? 0,
            growth_rate: orderPerformance?.average_fulfillment_time.growth_rate ?? 0

        }

    ]

    type orderPerformanceType = typeof orderPerformanceList[0]
    return (
        <>
            <ReportsKPICard cardList={cardList} />
            <div className="p-3 bg-white rounded-lg mt-5">
                <h1 className="text-black font-bold text-xl">
                    Period Comparison
                </h1>
                <p className="text-sm text-gray-500 font-bold">Compare key metrics between the selected period and previous period</p>

                <div className="flex gap-5 items-center ">
                    <table className="mt-3 table-fixed text-sm flex-3">
                        <thead className="bg-gray-100 text-gray-700">
                            <tr>
                                <th className="p-3 text-left ">
                                    Period
                                </th>
                                <th className="p-3 text-center ">
                                    Gross Revenue
                                </th>
                                <th className="p-3 text-center">
                                    Net Revenue
                                </th>
                                <th className="p-3 text-center">
                                    Total Orders
                                </th>
                                <th className="p-3 text-center ">
                                    Average Order Value
                                </th>
                                <th className="p-3 text-center ">
                                    Refund Rate
                                </th>
                            </tr>
                        </thead>

                        <tbody>
                            {comparisonList?.map((data: comparsionData, index) => (
                                <tr
                                    key={Math.random() * 999999999}
                                    className="border-l border-r border-b border-gray-200 ">
                                    <td className="p-3 text-left font-bold">
                                        <p className="text-black font-bold text-[16px]">{data.title}</p>
                                        <p className="text-gray-400 font-normal text-sm">{data.startDate.split('T')[0]} ~ {data.endDate?.split('T')[0]}</p>
                                    </td>
                                    <td className="p-3 text-center font-bold">
                                        NT$ {currencyFormatter.format(data.result?.GrossRevenue.current_value ?? 0)}
                                    </td>
                                    <td className="p-3 text-center font-bold">
                                        NT$ {currencyFormatter.format(data.result?.NetRevenue.current_value ?? 0)}
                                    </td>
                                    <td className="p-3 text-center font-bold">
                                        {data.result?.TotalOrders.current_value ?? 0}
                                    </td>
                                    <td className=" text-center font-bold">
                                        NT$ {currencyFormatter.format(data.result?.AverageOrderValue.current_value ?? 0)}
                                    </td>
                                    <td className=" text-center font-bold">
                                        {data.result?.RefundRate.current_value ?? 0}%
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>

                    <div className="p-4 bg-green-100 rounded-2xl flex-1 grid">
                        <h1 className="font-bold text-black text-lg">Net Revenue Change</h1>
                        <div className="flex gap-2 items-center justify-between">
                            <p className={`text-5xl font-bold ${Number(netRevenueChange) < 0 ? "text-red-700" : "text-green-700"}`}>{Number(netRevenueChange) > 0 && "+"}{currencyFormatter.format(Number(netRevenueChange)) ?? " --.--"}%</p>
                            <div className={`p-5 rounded-full  ${Number(netRevenueChange) < 0 ? "bg-red-200" : "bg-green-200"}`}>
                                {Number(netRevenueChange) < 0 ? <FaArrowTrendDown className="text-xl text-red-700" /> : <FaArrowTrendUp className="text-4xl text-green-700" />}
                            </div>
                        </div>
                        <p className={`text-2xl font-bold ${Number(netRevenueDifferent) < 0 ? "text-red-700" : "text-green-700"}`}>{Number(netRevenueChange) > 0 && "+"}{currencyFormatter.format(netRevenueDifferent ?? 0) ?? " --.--"}</p>


                    </div>
                </div>


            </div>

            <div className="flex gap-4 items-center">
                <div className="p-3 bg-white rounded-lg mt-5 flex-3">
                    <h1 className="text-black font-bold text-xl">
                        Monthly Revenue Analysis
                    </h1>
                    <p className="text-sm text-gray-500 font-bold">Monthly revenue,refunds and net revenue in the selected period.</p>
                    <div className="flex gap-5 items-center">
                        <table className="mt-3 table-fixed text-sm w-full">
                            <thead className="bg-gray-100 text-gray-700">
                                <tr>
                                    <th className="p-3 text-left">
                                        Month
                                    </th>
                                    <th className="p-3 text-left ">
                                        Gross Revenue
                                    </th>
                                    <th className="p-3 text-center">
                                        Net Revenue
                                    </th>
                                    <th className="p-3 text-center">
                                        Total Orders
                                    </th>
                                    <th className="p-3 text-center">
                                        Average Order Value
                                    </th>
                                    <th className="p-3 text-center ">
                                        Refunds Rate
                                    </th>
                                </tr>
                            </thead>

                            <tbody>
                                {fourMonthsSalesData?.map((data: salesData, index) => {
                                    const month = subMonths(today, index)
                                    return (
                                        <tr
                                            key={Math.random() * 999999999}
                                            className="border-l border-r border-b border-gray-200 ">
                                            <td className="p-3 align-middle">
                                                {month.getFullYear()}/{month.getMonth()}
                                            </td>
                                            <td className="p-3 text-left font-bold">
                                                NT$ {currencyFormatter.format(data?.GrossRevenue.current_value ?? 0)}
                                            </td>
                                            <td className="p-3 text-center font-bold">
                                                NT$ {currencyFormatter.format(data?.NetRevenue.current_value ?? 0)}
                                            </td>
                                            <td className="p-3 text-center font-bold">
                                                {data?.TotalOrders.current_value ?? 0}
                                            </td>
                                            <td className="p-3 text-center font-bold">
                                                NT$ {currencyFormatter.format(data?.AverageOrderValue.current_value ?? 0)}
                                            </td>
                                            <td className="p-3 text-center font-bold">
                                                {data?.RefundRate.current_value ?? 0}%
                                            </td>
                                        </tr>
                                    )
                                })}
                            </tbody>
                        </table>


                    </div>


                </div>

                <div className="p-3 bg-white rounded-lg mt-5 flex-1.5">
                    <h1 className="text-black font-bold text-xl">
                        Order Performance
                    </h1>
                    <p className="text-sm text-gray-500 font-bold">Order outcome and effieicney in the selected period.</p>

                    <div className="">
                        {orderPerformanceList?.map((data: orderPerformanceType) => {
                            return (
                                <div className="flex items-center p-3">
                                    <div className="flex items-center gap-2">
                                        <div className={`${data.iconStyle} text-xl rounded-full p-2`}>
                                            {data.icon}
                                        </div>
                                        <div className="flex items-center justify-end border-b border-b-gray-200 p-2 gap-3">
                                            <p className="font-bold text-sm w-50 text-left">{data.title}</p>
                                            <p className="font-bold text-sm w-10 text-right">{data.current_value}</p>
                                            <p className="font-bold text-xs text-gray-500 w-50 text-right">{data.subTitle}</p>
                                            <p className={`font-bold text-sm w-10 text-right ${data?.growth_rate && data?.growth_rate < 0 ? "text-red-500" : "text-green-500"}`}>{data.growth_rate}%</p>
                                        </div>
                                    </div>

                                </div>
                            )
                        })}

                    </div>
                </div>
            </div>

        </>

    )
}
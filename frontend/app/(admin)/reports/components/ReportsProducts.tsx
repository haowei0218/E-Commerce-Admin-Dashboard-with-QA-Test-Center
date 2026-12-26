import { ReportsKPICard } from "./KPICard";
import { card } from "../type";
import { fetchReportsSalesOverView, fetchOrderPerformance, fetchReportsProductsOverview, fetchReportsProductsPerformanceComparsion, fetchReportsProductsPerformance } from "@/lib/reports";
import { queryOptions } from "@/lib/api-hook";
import { dataTagErrorSymbol, useQuery } from "@tanstack/react-query";
import { DateRange } from "react-day-picker";
import { Dispatch, SetStateAction, useState } from "react";
import { subMonths, addDays, startOfDay, startOfMonth, addMonths } from "date-fns";
import { KPIBasicPointer, reportsProductPerformance } from "@/type/reports/basic";
import { currencyFormatter } from "@/lib/utils";
import { IoMdArrowDropup } from "react-icons/io";
import { TiArrowSortedDown } from "react-icons/ti";

import { FaShoppingBag } from "react-icons/fa";
import { TbPercentage25 } from "react-icons/tb";
import { FaArrowTrendUp } from "react-icons/fa6";
import { RiLoopRightFill } from "react-icons/ri";
import { LuCrown } from "react-icons/lu";
import { FaCoins } from "react-icons/fa";
import { BsBox } from "react-icons/bs";
import { BsFillTagFill } from "react-icons/bs";
import Image from "next/image";
import UsePagination from "@/components/Pagination";

const upIcon = 'text-xl text-green-500 '
const downIcon = 'text-xl text-red-500'
export default function ReportsProducts({ dateRange }: { dateRange: DateRange | undefined }) {
    const [page, setPage] = useState<number>(1)
    const PAGE_SIZE = 4
    const reportsProductOverViewQuery = useQuery({
        queryKey: ['reports-products-overview', dateRange],
        queryFn: () => fetchReportsProductsOverview({ startDate: dateRange?.from?.toISOString(), endDate: dateRange?.to?.toISOString() }),
        enabled: Boolean(dateRange),
        ...queryOptions
    })
    const reportsProducts = reportsProductOverViewQuery.data?.getReportsProductPerformanceOverView
    const sellTopProduct = reportsProducts?.topProduct

    const reportsProductPerformanceComparsionQuery = useQuery({
        queryKey: ['reports-product-performance-comparsion', dateRange],
        queryFn: () => fetchReportsProductsPerformanceComparsion({ startDate: dateRange?.from?.toISOString(), endDate: dateRange?.to?.toISOString() }),
        enabled: Boolean(dateRange),
        ...queryOptions
    })
    const reportsProductPerformanceComparsion = reportsProductPerformanceComparsionQuery.data?.getReportsProductPerformanceComparsion

    const reportsProductPerformanceQuery = useQuery({
        queryKey: ['reports-product-performance', dateRange, page],
        queryFn: () => fetchReportsProductsPerformance({ startDate: dateRange?.from?.toISOString(), endDate: dateRange?.to?.toISOString(), page: page, pageSize: PAGE_SIZE }),
        enabled: Boolean(dateRange),
        ...queryOptions
    })
    const reportsProductPerformance = reportsProductPerformanceQuery.data?.getReportsProductPerformance.result

    const cardList = [
        {
            icon: <TbPercentage25 />,
            title: "Product Revenue Share",
            data: { current_value: reportsProducts?.ProductRevenueShare.current_value ?? 0, rate: reportsProducts?.ProductRevenueShare?.different_value ?? 0 },
            backgroundColor: "text-green-100 bg-green-500"
        },
        {
            icon: <FaArrowTrendUp />,
            title: "Product Sold",
            data: { current_value: reportsProducts?.ProductSold.current_value ?? 0, rate: reportsProducts?.ProductSold.different_value ?? 0 },
            backgroundColor: "text-blue-100 bg-blue-500"
        },
        {
            icon: <RiLoopRightFill />,
            title: "Product Refund Rate",
            data: { current_value: reportsProducts?.refundedRate.current_value ?? 0, rate: reportsProducts?.refundedRate.different_value ?? 0 },
            backgroundColor: "text-red-100 bg-red-500"
        }
    ]

    const reportsProductPerformanceComparsionList = [
        {
            icon: <FaCoins />,
            title: "Total Revenue",
            data: { current_value: reportsProductPerformanceComparsion?.total_revenue.current_value ?? 0, rate: reportsProductPerformanceComparsion?.total_revenue?.different_value ?? 0 },
        },
        {
            icon: <BsBox />,
            title: "Total Sales",
            data: { current_value: reportsProductPerformanceComparsion?.total_sales_products.current_value ?? 0, rate: `${reportsProductPerformanceComparsion?.total_sales_products?.different_value ?? 0}` },
        },
        {
            icon: <BsFillTagFill />,
            title: "Average Selling Price",
            data: { current_value: reportsProductPerformanceComparsion?.average_product_price.current_value ?? 0, rate: reportsProductPerformanceComparsion?.average_product_price?.different_value ?? 0 },
        },
    ]

    const totalCount = reportsProductPerformanceQuery.data?.getReportsProductPerformance.total_products ?? 1
    const totalPage = Math.ceil((totalCount / PAGE_SIZE))
    const prevPageNumber = page * PAGE_SIZE - (PAGE_SIZE - 1) <= 0 ? 0 : page * PAGE_SIZE - (PAGE_SIZE - 1)
    const nextPageNumber = page * PAGE_SIZE > totalCount ? totalCount : page * PAGE_SIZE
    return (
        <>
            <div className="flex items-center justify-between w-full gap-2">
                <div

                    className='flex flex-1 gap-4 itmes-start p-6 bg-white rounded-lg shadow shadow-gray-300'
                >
                    <div
                        className={`flex items-center justify-center rounded-full w-15 h-15 text-blue-100 bg-blue-500 text-3xl`}
                    >
                        <FaShoppingBag />
                    </div>

                    <div className='w-[80%]'>
                        <div className="flex justify-between items-center">
                            <h2 className='text-[16px] text-gray-500 font-bold'>
                                Best Selling Product
                            </h2>
                            <LuCrown className="text-yellow-400 text-xl font-bold" />
                        </div>

                        <p className='text-3xl font-bold'>{sellTopProduct?.product_name ?? "----"}</p>
                        <div className="flex gap-2 items-center ">
                            <p className='text-[16px] font-bold text-slate-500 line-clamp-1'>
                                {sellTopProduct?.purchase_quantity} item sold this month
                            </p>
                        </div>

                    </div>
                </div>
                <ReportsKPICard cardList={cardList} style="flex-3" />
            </div>
            <div className={`flex justify-between items-center mt-5 bg-white h-45 p-3 rounded-lg shadow shadow-gray-300`}>

                <div className="h-full flex items-start">
                    <div className="p-2" >
                        <h1 className="font-bold text-2xl text-black">
                            Product Performance Comparsion
                        </h1>
                        <p className="text-sm font-bold text-gray-500">Compare key product metrics with the previous period</p>
                    </div>
                </div>



                <div className="flex items-end flex-3 h-full">
                    {reportsProductPerformanceComparsionList.map((card) => {
                        return (
                            <div
                                key={Math.random() * 999999999}
                                className='flex flex-1 gap-4  p-6 bg-white '
                            >
                                <div
                                    className={`flex items-center justify-center rounded-full w-15 h-15 text-blue-500 bg-blue-100 text-3xl `}
                                >
                                    {card.icon}
                                </div>

                                <div className='w-[80%] border-r-2 border-r-gray-200'>
                                    <h2 className='text-[16px] text-gray-500 font-bold'>
                                        {card.title}
                                    </h2>
                                    <p className='text-3xl font-bold'>{card.title !== 'Total Sales' && "$"}{card.data.current_value ?? "---"}</p>
                                    <div className="flex gap-2 items-center">
                                        <p className='text-sm font-bold text-slate-500 line-clamp-1'>
                                            vs last month
                                        </p>
                                        <div className="flex items-center">
                                            {Number(card.data.rate) < 0 ? <TiArrowSortedDown className={downIcon} /> : <IoMdArrowDropup className={upIcon} />}
                                            <p className={`${Number(card.data.rate) < 0 ? "text-red-500" : "text-green-500"} text-sm font-bold`}>{card.title !== 'Total Sales' && "$"}{card.data.rate}{card.title === 'Total Sales' && "件商品"}</p>
                                        </div>
                                    </div>

                                </div>
                            </div>
                        )
                    })}
                </div>

            </div>
            <div className="p-3 bg-white rounded-lg mt-5 ">
                <h1 className="text-black font-bold text-xl">
                    Products Performance
                </h1>
                <div className="flex gap-5 items-center">
                    <table className="mt-3 table-fixed text-sm w-full">
                        <thead className="bg-gray-100 text-gray-700">
                            <tr>
                                <th className="p-3 text-left">
                                    #
                                </th>
                                <th className="p-3 text-left ">
                                    Product
                                </th>
                                <th className="p-3 text-center">
                                    This Month
                                </th>
                                <th className="p-3 text-center">
                                    Last Month
                                </th>
                                <th className="p-3 text-center">
                                    Growth Rate
                                </th>
                                <th className="p-3 text-center">
                                    Revenue Share
                                </th>
                            </tr>
                        </thead>

                        <tbody>
                            {!reportsProductPerformance && Array.from({ length: 4 }, (_, index) => {
                                return (
                                    <tr
                                        key={index}
                                        className="border-b border-gray-200 w-full"
                                    >
                                        <td className="p-3">
                                            <p className="text-blue-500 bg-blue-100 font-bold text-lg p-1.5 inline-block text-center rounded-lg w-10 h-10">{index + 1}</p>
                                        </td>
                                        <td key={index} className="p-3 text-left font-bold">
                                            -----
                                        </td>
                                        {
                                            Array.from({ length: 4 }, (_, index) => <td key={index} className="p-3 text-center font-bold">
                                                -----
                                            </td>)
                                        }


                                    </tr>
                                )
                            })
                            }
                            {reportsProductPerformance?.map((data: reportsProductPerformance, index) => {
                                const growth_rate_style = data.growth_rate < 0 ? "text-red-500 bg-red-100" : "text-green-500 bg-green-100"
                                return (
                                    <tr
                                        key={Math.random() * 999999999}
                                        className="border-l border-r border-b border-gray-200 w-full">
                                        <td className="p-3">
                                            <p className="text-blue-500 bg-blue-100 font-bold text-lg p-1.5 inline-block text-center rounded-lg w-10 h-10">{index + 1}</p>
                                        </td>
                                        <td className="p-3 text-left">
                                            <div className="flex items-items gap-4 ">
                                                <Image src={data.product_image_url} alt="image" width={40} height={40} />
                                                <div className="grid gpa-2 w-full">
                                                    <p className="font-bold text-black text-[16px] whitespace-nowrap">{data.product_name}</p>
                                                    <p className="font-bold text-gray-500 text-xs whitespace-nowrap">SKU : {data.product_sku}</p>
                                                </div>
                                            </div>
                                        </td>
                                        <td className="p-3 text-center">
                                            <div className="grid gpa-2 ">
                                                <p className="font-bold text-black text-[16px] whitespace-nowrap">{data.current_quantity}件</p>
                                                <p className="font-bold text-gray-500 text-sm whitespace-nowrap">NT{currencyFormatter.format(data.current_revenue)}</p>
                                            </div>
                                        </td>
                                        <td className="p-3 text-center">
                                            <div className="grid gpa-2 ">
                                                <p className="font-bold text-black text-[16px] whitespace-nowrap">{data.previous_quantity}件</p>
                                                <p className="font-bold text-gray-500 text-sm whitespace-nowrap">NT{currencyFormatter.format(data.previous_revenue)}</p>
                                            </div>
                                        </td>
                                        <td className="p-3 flex justify-center">
                                            <div className={`flex items-center gap-2 p-2 ${growth_rate_style} justify-center w-30 rounded-lg`}>
                                                {data.growth_rate < 0 ? <TiArrowSortedDown size={20} /> : <IoMdArrowDropup size={20} />}
                                                <p className={`font-bold text-[16px] whitespace-nowrap`}>{data.growth_rate}%</p>
                                            </div>
                                        </td>
                                        <td className="p-3 text-center">
                                            <p className="font-bold text-black text-[16px] whitespace-nowrap">{data.revenue_share}%</p>
                                        </td>
                                    </tr>
                                )
                            })}
                        </tbody>
                    </table>

                </div>
                <div className='flex justify-between items-center w-full mt-5'>
                    <p className='text-lg text-gray-500 font-bold'>
                        Showing {prevPageNumber} - {nextPageNumber} of {totalCount} Result
                    </p>
                    <UsePagination totalPage={totalPage} PAGE={page} setPageFn={setPage} />
                </div>
            </div>
        </>

    )
}
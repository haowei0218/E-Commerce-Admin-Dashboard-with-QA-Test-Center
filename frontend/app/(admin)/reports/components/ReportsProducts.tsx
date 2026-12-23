import { ReportsKPICard } from "./KPICard";
import { card } from "../type";
import { fetchReportsSalesOverView, fetchOrderPerformance, fetchReportsProductsOverview, fetchReportsProductsPerformanceComparsion } from "@/lib/reports";
import { queryOptions } from "@/lib/api-hook";
import { dataTagErrorSymbol, useQuery } from "@tanstack/react-query";
import { DateRange } from "react-day-picker";
import { Dispatch, SetStateAction } from "react";
import { subMonths, addDays, startOfDay, startOfMonth, addMonths } from "date-fns";
import { KPIBasicPointer } from "@/type/reports/basic";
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

const upIcon = 'text-xl text-green-500 '
const downIcon = 'text-xl text-red-500'
export default function ReportsProducts({ dateRange }: { dateRange: DateRange | undefined }) {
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

        </>

    )
}
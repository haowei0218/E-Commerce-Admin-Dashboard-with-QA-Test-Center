'use client'
import { getCustomerById } from "@/lib/customers.api"
import { getOrderByCustomerId, getOrderStatisticsByCustomerId } from "@/lib/orders.api"
import { useQuery } from "@tanstack/react-query"
import { useParams } from "next/navigation"
import Link from "next/link"
import { FaLongArrowAltLeft } from "react-icons/fa"
import { FaUser } from "react-icons/fa";
import { FaRegCopy } from "react-icons/fa6";
import { MdDateRange } from "react-icons/md";
import { formatDate } from "@/lib/utils"
import { toast } from "sonner"
import { FaCircle } from "react-icons/fa";
import { FiShoppingCart } from "react-icons/fi";
import { FaCoins } from "react-icons/fa6";
import { FcStatistics } from "react-icons/fc";

import { MdOutlineDateRange } from "react-icons/md";
import OrderStatisticsCard from "../../components/OrderStatisticsCard"
import { IoPersonSharp } from "react-icons/io5";
import { IoIosSettings } from "react-icons/io";
import { MdNoteAlt } from "react-icons/md";
import { useRouter } from "next/navigation"
import { ordersTableHeaders } from "@/lib/data"
import { OrdersTable } from "@/app/(admin)/orders/components/orders-table"
import { MdHistory } from "react-icons/md";

export default function Details() {
    const customer = useParams<{ id: string }>()
    const router = useRouter()

    const customerDetailsQuery = useQuery({
        queryKey: ['custoemr-details'],
        queryFn: () => getCustomerById(customer.id),
        enabled: Boolean(customer.id)
    })

    const details = customerDetailsQuery.data?.getCustomerById.result

    const customerOrdersQuery = useQuery({
        queryKey: ['customer-orders'],
        queryFn: () => getOrderByCustomerId(customer.id),
        enabled: Boolean(customer.id)
    })

    const ordersByCustomer = customerOrdersQuery.data?.getOrderByCustomerId.orders ?? []

    const ordersStatisticsByCustomerIdQuery = useQuery({
        queryKey: ['orders-statistics-by-customer'],
        queryFn: () => getOrderStatisticsByCustomerId(customer.id),
        enabled: Boolean(customer.id)
    })

    const orderStatisticsByCustomer = ordersStatisticsByCustomerIdQuery.data?.getOrderStatisticsByCustomerId

    const handleCopy = () => {
        navigator.clipboard.writeText(customer.id)
        toast.success('複製ID成功')
    }

    const cardList = [
        {
            icon: <FiShoppingCart />,
            title: "Total Orders",
            data: orderStatisticsByCustomer?.total_orders ?? 0,
            backgroundColor: "bg-purple-100 text-purple-500"

        },
        {
            icon: <FaCoins />,
            title: "Total Spent",
            data: orderStatisticsByCustomer?.total_spent ?? 0,
            backgroundColor: "bg-green-100 text-green-500"

        },
        {
            icon: <FcStatistics />,
            title: "Avg Price",
            data: orderStatisticsByCustomer?.avg_price ?? 0,
            backgroundColor: "bg-blue-100 text-blue-500"

        },
        {
            icon: <MdOutlineDateRange />,
            title: "Last Orders Date",
            data: formatDate(orderStatisticsByCustomer?.last_order_date).split(" ")[0] ?? "-",
            backgroundColor: "bg-yellow-100 text-yellow-500"

        }
    ]

    return (
        <div className='bg-gray-100 w-full h-full p-5 overflow-y-auto'>
            <div className="flex justify-between items-center">
                <div className="flex flex-col justify-center items-start gap-5">
                    <h1 className='text-3xl font-bold'>
                        Customer Details
                    </h1>
                    <div className="flex items-center">
                        <div className="h-5 flex justify-start items-center ">
                            <span className='text-gray-500 text-md font-medium'>
                                View customers information , purchase statistics and orders history
                            </span>
                        </div>
                    </div>
                </div>
                <button className="flex w-50 h-15 justify-center items-center gap-2 hover:bg-gray-300 hover:cursor-pointer border-2 border-gray-300 rounded-lg bg-white" >
                    <FaLongArrowAltLeft className="font-normal text-black" />
                    <Link href='/customers' className="text-lg font-normal text-black">Back to customers</Link>
                </button>
            </div>

            <div className="w-full rounded-lg bg-white p-8 flex mt-5 gap-5">
                <div className="flex items-center justify-center bg-blue-200 rounded-full p-2 w-20 h-20">
                    <FaUser className="text-blue-500 text-5xl" />
                </div>

                <div className="flex justify-between items-start w-full">
                    <div className="grid gap-2 justify-start items-center">
                        <h1 className="text-2xl font-bold text-black">{details?.name ?? "-"}</h1>

                        <div className="flex items-center gap-2">
                            <span className="text-sm font-medium text-gray-500" >Customer ID : {details?.id ?? "-"}</span>
                            <button type="button" onClick={handleCopy}><FaRegCopy className="text-sm font-medium text-gray-500" /></button>
                        </div>

                        <div className="flex items-center gap-2">
                            <button className="text-sm font-medium text-gray-500" ><MdDateRange /></button>
                            <span className="text-sm font-medium text-gray-500">Registered Date : {formatDate(details?.created_at) ?? "-"}</span>
                        </div>

                    </div>

                    <div className={`flex items-center  gap-2 px-2  py-1 ${details?.status === 'Active' ? 'text-green-700 bg-green-300' : 'text-red-700 bg-red-300'} rounded-2xl`}>
                        <FaCircle />
                        <span>{details?.status ?? "-"}</span>
                    </div>
                </div>


            </div>

            <div className="flex gap-2 justify-between items-center mt-5">
                {
                    cardList.map((card) => <OrderStatisticsCard props={card} key={card.title} />)
                }
            </div>

            <div className="mt-5 flex jsutify-between gap-4">
                <div className="grid p-4 gap-2 border-t border-t-gray-200  bg-white rounded-md w-full">

                    <div className="flex gap-4 border-b jsutify-start items-center border-b-gray-200 p-3">
                        <IoPersonSharp className="text-2xl font-black text-black " />
                        <span className="text-2xl font-bold text-black ">Personal Information</span>
                    </div>
                    <div className="flex gap-2 items-center jsutify-start border-b border-b-gray-200 p-3">
                        <span className="text-lg text-gray-400 w-[50%]">Full Name</span>
                        <span className="text-lg text-black w-[50%]">{details?.name ?? "-"}</span>
                    </div>
                    <div className="flex gap-2 items-center jsutify-start border-b border-b-gray-200 p-3">
                        <span className="text-lg text-gray-400 w-[50%]">Email</span>
                        <span className="text-lg text-black w-[50%]">{details?.email ?? "-"}</span>
                    </div>
                    <div className="flex gap-2 items-center jsutify-start border-b border-b-gray-200 p-3">
                        <span className="text-lg text-gray-400 w-[50%]">Phone</span>
                        <span className="text-lg text-black w-[50%]">{details?.phone ?? "-"}</span>
                    </div>
                </div>

                <div className="grid p-4 gap-2 border-t border-t-gray-200  bg-white rounded-md w-full">

                    <div className="flex gap-4 border-b jsutify-start items-center border-b-gray-200 p-3">
                        <IoIosSettings className="text-2xl font-black text-black " />
                        <span className="text-2xl font-bold text-black ">Account Information</span>
                    </div>
                    <div className="flex gap-2 items-center jsutify-start border-b border-b-gray-200 p-3">
                        <span className="text-lg text-gray-400 w-[50%]">Status</span>
                        <div className={`flex items-center  gap-2 px-2  py-1 ${details?.status === 'Active' ? 'text-green-700 bg-green-300' : 'text-red-700 bg-red-300'} rounded-2xl`}>
                            <FaCircle />
                            <span>{details?.status ?? "-"}</span>
                        </div>
                    </div>
                    <div className="flex gap-2 items-center jsutify-start border-b border-b-gray-200 p-3">
                        <span className="text-lg text-gray-400 w-[50%]">Registered Date</span>
                        <span className="text-lg text-black w-[50%]">{formatDate(details?.created_at) ?? "-"}</span>
                    </div>
                    <div className="flex gap-2 items-center jsutify-start border-b border-b-gray-200 p-3">
                        <span className="text-lg text-gray-400 w-[50%]">Last Updated Date</span>
                        <span className="text-lg text-black w-[50%]">{formatDate(details?.updated_at) ?? "-"}</span>
                    </div>
                </div>

                <div className="border-t border-t-gray-200  bg-white rounded-md w-full p-4">

                    <div className="flex gap-4 border-b jsutify-start items-center border-b-gray-200 p-3 mb-2">
                        <MdNoteAlt className="text-2xl font-black text-black " />
                        <span className="text-2xl font-bold text-black ">Internal Note</span>
                    </div>
                    <div className="flex gap-2 items-start jsutify-start border-b border-b-gray-200 p-3 bg-purple-100 h-40 rounded-lg">
                        <span className="text-sm text-gray w-[50%]">{ordersByCustomer[0]?.note ?? "-"}</span>
                    </div>

                    <span className="text-gray-500 text-xs font-normal">Last updated date : {formatDate(ordersByCustomer[0]?.updated_at) ?? "-"}</span>

                </div>
            </div>


            <div className="bg-white p-5 mt-5 rounded-lg shadow-lg">

                <div className="flex justify-between items-center">
                    <div className="flex items-center gap-3 text-lg font-bold text-black">
                        <MdHistory />
                        <h1>Orders History</h1>
                    </div>

                    <Link href={'/orders'} className="p-2  text-purple-600 border-gray-200 border rounded-lg font-normal text-lg ">View all orders</Link>

                </div>
                {!customerOrdersQuery.isLoading &&
                    <div className='rounded-t-2xl border-t border-l border-r m-auto border-gray-200 overflow-y-auto mt-5'>
                        <OrdersTable orders={ordersByCustomer.slice(0, 3)} headers={ordersTableHeaders} router={router} />
                    </div>
                }
            </div>
        </div>

    )
}
'use client'
import { TbReportAnalytics } from 'react-icons/tb'
import { FiUsers } from 'react-icons/fi'
import { BsBox } from 'react-icons/bs'
import { RiTodoLine } from 'react-icons/ri'
import { IoIosMenu } from 'react-icons/io'
import DashboardCards from '@/components/DashboardCards'
import { useQuery } from '@tanstack/react-query'
import { getDashboardAttention, getDashboardStatistics, getOrderWithDashboard } from '@/lib/dashboard.api'
import { FaTag } from "react-icons/fa6";
import { FaUsers } from "react-icons/fa";
import { FaWallet } from "react-icons/fa6";
import { FaListAlt } from "react-icons/fa";
import { StatisticsCard } from '@/components/StatisticsCard'
import { RecentOrderTable } from './components/Recent-order-table'
import { dashboardRecentOrderList } from '@/lib/data'
import Link from 'next/link'
import { FaShippingFast } from "react-icons/fa";
import { RiBox3Fill } from "react-icons/ri";
import { getOrdersStatistics } from '@/lib/orders.api'
import { FaCircle } from "react-icons/fa6";

import { IoIosReturnLeft } from "react-icons/io";
import StatusCardList from './components/StatusCardList'
import { useState } from 'react'
import { Calendar } from '@/components/ui/calendar'
import { format } from 'date-fns'
import { DatePicker } from './components/DatePicker'
import { PageBaiscStyle } from '@/app/style'

const dashboardCards = [
  {
    title: 'Total Orders',
    value: '2356',
    icon: <TbReportAnalytics className='text-2xl text-blue-400' />,
    style: 'bg-[rgba(94,185,245,0.41)]',
  },
  {
    title: 'Total Users',
    value: '1,245',
    icon: <FiUsers className='text-2xl text-green-600' />,
    style: 'bg-[rgba(9,191,26,0.34)]',
  },
  {
    title: 'Total Products',
    value: '864',
    icon: <BsBox className='text-2xl text-purple-600' />,
    style: 'bg-[rgba(206,133,248,0.41)]',
  },
  {
    title: 'Total Runs',
    value: '128',
    icon: <RiTodoLine className='text-2xl text-yellow-600' />,
    style: 'bg-[rgba(235,159,13,0.34)]',
  },
  {
    title: 'Actives Tests',
    value: '32',
    icon: <IoIosMenu className='text-2xsssl text-blue-600' />,
    style: 'bg-[rgba(94,185,245,0.41)]',
  },
]

export default function Dashboard() {
  const [dateType, setDateType] = useState<'today' | 'last_week' | 'this_month'>('today')

  function handleStatisticsParams(type: typeof dateType) {
    setDateType(type)
  }

  const dashboardStatisticsQuery = useQuery({
    queryKey: ['dashboard-statistics', dateType],
    queryFn: () => getDashboardStatistics({ dateType: dateType })
  })

  const statistics = dashboardStatisticsQuery.data?.InitDashboardStatistics

  const dashboardAttentionQuery = useQuery({
    queryKey: ['dashboard-Attention', dateType],
    queryFn: () => getDashboardAttention({ dateType: dateType })
  })

  const attention = dashboardAttentionQuery.data?.InitNeedAttentionList

  const dashboardOrderQuery = useQuery({
    queryKey: ['dashboard-orders', dateType],
    queryFn: () => getOrderWithDashboard({ dateType: dateType })
  })

  const dashboardOrder = dashboardOrderQuery.data?.InitOrder.list.slice(0, 8) ?? []


  const ordersStatisticsQuery = useQuery({
    queryKey: ['orders-statistics', dateType],
    queryFn: () => getOrdersStatistics()
  })

  const order_statistics = ordersStatisticsQuery.data?.getOrdersStatistics

  const cardList = [
    {
      icon: <FaWallet />,
      title: 'Total Amount',
      data: statistics?.total_orders_amount ?? 0,
      percent: 100,
      subtitle: 'all products',
      backgroundColor: 'bg-blue-100 text-blue-600',
    },
    {
      icon: <FaListAlt />,
      title: 'Total Orders',
      data: statistics?.total_orders ?? 0,
      percent: 100,
      subtitle: 'Products in preparation',
      backgroundColor: 'bg-gray-100 text-gray-500',
    },
    {
      icon: <FaUsers />,
      title: 'New registered customers',
      data: statistics?.new_register_customer ?? 0,
      percent: 100,
      subtitle: 'Available for purchase',
      backgroundColor: 'bg-green-100 text-green-500',
    },
    {
      icon: <FaTag />,
      title: 'Average order value',
      data: statistics?.average_orders_value ?? 0,
      percent: 100,
      subtitle: 'Out-of-stock or sold-out products',
      backgroundColor: 'bg-orange-100 text-orange-500',
    }
  ]

  const statisticsList = [
    {
      title: "Completed",
      style: "text-green-500 text-xs",
      value: order_statistics?.completed_orders ?? 0
    },

    {
      title: "Processing",
      style: "text-blue-500 text-xs",
      value: order_statistics?.processing_orders ?? 0
    },
    {
      title: "Pending",
      style: "text-yellow-500 text-xs",
      value: order_statistics?.pending_orders ?? 0
    },
    {
      title: "Cancelled",
      style: "text-gray-500 text-xs",
      value: order_statistics?.cancelled_orders ?? 0
    }
  ]



  return (
    <div className={PageBaiscStyle}>
      <div className='flex flex-col gap-2 m-auto py-5'>
        <div className='flex items-center justify-between w-full'>
          <div>
            <h1 className='text-2xl'>
              <strong>Dashboard </strong>
            </h1>
            <span className='text-gray-400 text-sm font-bold'>
              Welcome back , Admin! Here's what's happening with your system
              today.
            </span>
          </div>
          <div className='flex gap-2 items-center '>
            <button className='p-2 border-2 border-blue-500 text-blue-500 rounded-xl font-bold hover:bg-blue-500 hover:text-white' onClick={() => handleStatisticsParams('today')}>Today</button>
            <button className='p-2 border-2 border-blue-500 text-blue-500 rounded-xl font-bold hover:bg-blue-500 hover:text-white' onClick={() => handleStatisticsParams('last_week')}>Last week</button>
            <button className='p-2 border-2 border-blue-500 text-blue-500 rounded-xl font-bold hover:bg-blue-500 hover:text-white' onClick={() => handleStatisticsParams('this_month')}>This month</button>
          </div>


        </div>


        <StatisticsCard cardList={cardList} />


        <div className='flex mt-5 gap-6'>

          <div className='p-4 bg-white border border-gray-300 rounded-lg'>
            <div className='flex items-center justify-between w-full mb-5'>
              <div className='grid gap-2'>
                <span className='font-bold text-black text-lg'>Recent Order</span>
                <span className='font-bold text-gray-500 text-sm'>Latest orders in the selected period</span>
              </div>

              <Link href={'/orders'} className="p-2 text-blue-600 border-gray-200 border rounded-lg font-normal text-sm  hover:bg-blue-600 hover:text-white">View all orders</Link>
            </div>
            <RecentOrderTable orders={dashboardOrder} headers={dashboardRecentOrderList} />
          </div>





          <div className='grid w-full gap-4'>
            <div className='p-4 bg-white border border-gray-300 rounded-lg w-full'>
              <div className='grid gap-2 '>
                <span className='font-bold text-black text-lg'>Need Attention</span>
                <span className='font-bold text-gray-500 text-sm'>Current store tasks across all date</span>
              </div>

              <div className='flex items-center w-full justify-between border border-gray-200 rounded-lg p-4 mt-5 hover:bg-gray-100'  >

                <div className='flex items-center gap-4'>
                  <div className='p-2 bg-blue-100 rounded-lg text-blue-500'>
                    <FaShippingFast className='text-2xl' />
                  </div>
                  <div className='grid gap-2'>
                    <span className='font-bold text-black text-sm'>Order to ship</span>
                  </div>
                </div>
                <div className='w-8 h-8 py-1 text-center bg-gray-300 rounded-lg text-gray-500'>
                  {attention?.shipping_orders}
                </div>
              </div>
              <div className='flex items-center w-full justify-between border border-gray-200 rounded-lg p-4 mt-5 hover:bg-gray-100'  >

                <div className='flex items-center gap-4'>
                  <div className='p-2 bg-orange-100 rounded-md text-orange-500'>
                    <RiBox3Fill className='text-2xl' />
                  </div>

                  <div className='grid gap-2'>
                    <span className='font-bold text-black text-sm'>Low Stock Products</span>
                  </div>
                </div>



                <div className='w-8 h-8 py-1 text-center bg-gray-300 rounded-lg text-gray-500'>
                  {attention?.low_stock_products}
                </div>
              </div>
              <div className='flex items-center w-full justify-between border border-gray-200 rounded-lg p-4 mt-5 hover:bg-gray-100'  >

                <div className='flex items-center gap-4'>
                  <div className='p-2 bg-red-100 rounded-lg text-red-500'>
                    <IoIosReturnLeft className='text-2xl' />
                  </div>

                  <div className='grid gap-2'>
                    <span className='font-bold text-black text-sm'>Refunded Request</span>
                  </div>
                </div>

                <div className='w-8 h-8 py-1 text-center bg-gray-300 rounded-lg text-gray-500'>
                  {attention?.refunded_request}
                </div>
              </div>
            </div>

            <div className='p-4 bg-white border border-gray-300 rounded-lg w-full' >
              <div className='grid gap-1'>
                <span className='font-bold text-black text-lg'>Order Status</span>
                <span className='font-bold text-gray-500 text-sm'>Order placed selected in the period</span>
              </div>

              <div className="grid grid-cols-2 gap-4 mt-2">
                <StatusCardList statusCardList={statisticsList} />
              </div>
            </div>
          </div>


        </div>
      </div>
    </div>
  )
}

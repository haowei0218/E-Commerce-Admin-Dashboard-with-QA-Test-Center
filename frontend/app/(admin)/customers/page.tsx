"use client"
import PageTitle from "@/components/ui/PageTitle"
import { ExportButton } from "@/components/Button"
import { exportCSV } from "@/lib/utils"
import { StatisticsCard } from "@/components/StatisticsCard"
import { SearchBox } from "@/components/Filter"
import { SelectMenu } from "@/components/SelectMenu"
import { FilterButton } from "@/components/Filter"
import UsePagination from "@/components/Pagination"
import { useState } from "react"
import { fetchCustomerPayload, CustomerStatus } from "@/type/customers/basic.type"
import { useQuery } from "@tanstack/react-query"
import { getCustomers, getCustomersStatistics } from "@/lib/customers.api"
import { custom } from "zod"
import { CustomersTable } from "./components/CustomersTable"
import { useRouter } from 'next/navigation'
import { CustomersStatusList } from "@/lib/data"
import { customersTableHeaders } from "@/lib/data"
import { calculatePercentage } from "@/lib/utils"
import { IoArchiveOutline } from "react-icons/io5";
import { FiBox } from "react-icons/fi"
import { IoTimeOutline } from "react-icons/io5"
import { IoIosCloseCircleOutline } from "react-icons/io";
import { IoIosPersonAdd } from "react-icons/io";
import { DatePickerWithRange } from "./components/DatePicker"
import React from "react"
import { DateRange } from "react-day-picker"
import { addDays } from "date-fns"
import { PAGE_SIZE } from "@/components/Pagination"
import { Loading } from "./components/CustomersTable-loading"
import { PageBaiscStyle } from "@/app/style"

export default function Customers() {
    const [keywords, setKeywords] = useState<string>("")
    const [customersStatus, setCustomersStatus] = useState<CustomerStatus | "All">('All')
    const [page, setPage] = useState<number>(1)
    const router = useRouter()
    const [date, setDate] = useState<DateRange | undefined>(undefined)
    const [filter, setFilter] = useState<fetchCustomerPayload>({
        keyword: "",
        status: "All",
        page: 1,
        pageSize: PAGE_SIZE,
        dateRange: undefined
    })


    const handleSearch = () => {
        setFilter({
            keyword: keywords,
            status: 'All',
            page: page,
            pageSize: PAGE_SIZE

        })
    }

    const handleFilter = () => {
        setFilter({
            keyword: "",
            status: customersStatus,
            page: page,
            pageSize: PAGE_SIZE,
            dateRange: date

        })
    }

    const resetFilter = () => {
        setKeywords("")
        setCustomersStatus('All')
        setDate(undefined)
        setFilter({
            keyword: "",
            status: "All",
            page: 1,
            pageSize: PAGE_SIZE,
            dateRange: undefined
        })
    }


    const customersQuery = useQuery({
        queryKey: ['customers-query', filter, page],
        queryFn: () => getCustomers(filter)
    })

    const customersStatisticsQuery = useQuery({
        queryKey: ['customers-statistics-query'],
        queryFn: () => getCustomersStatistics()
    })

    const customers = customersQuery.data?.getCustomers.data ?? []
    const totalCount = customersQuery.data?.getCustomers.totalCount ?? 0
    const totalPage = Math.ceil((totalCount / PAGE_SIZE))
    const prevPageNumber = page * PAGE_SIZE - (PAGE_SIZE - 1) <= 0 ? 0 : page * PAGE_SIZE - (PAGE_SIZE - 1)
    const nextPageNumber = page * PAGE_SIZE > totalCount ? totalCount : page * PAGE_SIZE



    const statistics = customersStatisticsQuery.data?.getCustomersStatistics

    const cardList = [
        {
            icon: <FiBox />,
            title: 'Total Customers',
            data: statistics?.total_customers ?? 0,
            percent: 100,
            subtitle: 'all customers',
            backgroundColor: 'bg-blue-100 text-blue-600',
        },
        {
            icon: <IoTimeOutline />,
            title: 'Active Customers',
            data: statistics?.active_customers ?? 0,
            percent: calculatePercentage(statistics?.active_customers ?? 0, statistics?.total_customers ?? 0),
            subtitle: 'Customers who are currently active',
            backgroundColor: 'bg-green-100 text-green-500',
        },
        {
            icon: <IoIosCloseCircleOutline />,
            title: 'Inactive Customers',
            data: statistics?.inactive_customers ?? 0,
            percent: calculatePercentage(statistics?.inactive_customers ?? 0, statistics?.total_customers ?? 0),
            subtitle: 'Customers who are currently inactive',
            backgroundColor: 'bg-red-100 text-red-500',
        },
        {
            icon: <IoIosPersonAdd />,
            title: 'Today Registered Customers',
            data: statistics?.today_registered_customers ?? 0,
            percent: calculatePercentage(statistics?.today_registered_customers ?? 0, statistics?.total_customers ?? 0),
            subtitle: 'New registered customers today',
            backgroundColor: 'bg-yellow-100 text-yellow-500',
        }
    ]


    return (
        <div className={PageBaiscStyle}>
            {/* page title */}
            <div className='m-auto py-5'>
                <PageTitle
                    children={
                        <div className='flex gap-2'>
                            <ExportButton exportFn={() => exportCSV(customers, ['id', 'name', 'email', 'phone', 'status', 'created_at', 'updated_at'], 'customers')} />
                        </div>
                    }
                    mainTitle='Customers'
                    subTitle='Manage store customers'
                />
            </div>

            <StatisticsCard cardList={cardList} />
            <div className='bg-white rounded-md p-7 mt-5 '>
                <div className='m-auto grid w-full grid-cols-[minmax(0,2fr)_minmax(0,2fr)_minmax(0,2fr)_auto] items-end gap-2 mb-10'>
                    <SearchBox setKeyWords={setKeywords} keywords={keywords} onHandleSearch={handleSearch} />
                    <SelectMenu props={CustomersStatusList} value={customersStatus} onSelectMenuValueChange={setCustomersStatus} label="Customers Status" />
                    <DatePickerWithRange date={date} dateController={setDate} />
                    <FilterButton clearFilterFn={resetFilter} FilterFn={handleFilter} />

                </div>

                {/* table*/}
                {customersQuery.isLoading &&
                    <div className='rounded-t-2xl border-t border-l border-r m-auto border-gray-200 overflow-y-auto'>
                        <Loading headerList={customersTableHeaders} parameterNumber={customersTableHeaders.length} />
                    </div>}

                {!customersQuery.isLoading &&
                    <div className='rounded-t-2xl border-t border-l border-r m-auto border-gray-200 overflow-y-auto'>
                        <CustomersTable customers={customers} headers={customersTableHeaders} router={router} />
                    </div>
                }
                <div className='flex justify-between items-center w-full mt-5'>
                    <p className='text-lg text-gray-500 font-bold'>
                        Showing {prevPageNumber} - {nextPageNumber} of {totalCount} Result
                    </p>
                    <UsePagination totalPage={totalPage} PAGE={page} setPageFn={setPage} />
                </div>
            </div>
        </div>
    )
}

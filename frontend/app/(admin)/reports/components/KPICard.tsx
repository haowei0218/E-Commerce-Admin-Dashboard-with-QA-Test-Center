import { calculatePercentage } from "@/lib/utils"
import { ReactNode } from "react"
import { IconType } from "react-icons/lib"
import { IoMdArrowDropup } from "react-icons/io";
import { TiArrowSortedDown } from "react-icons/ti";
import { KPIBasicPointer } from "@/type/reports/basic";

type card = {
    icon: ReactNode
    title: string
    data: { current_value: number | undefined, rate: number | undefined }
    backgroundColor: string
    subContent?: string
}



const upIcon = 'text-xl text-green-500 '
const downIcon = 'text-xl text-red-500'
const noDisplayCoinIcon = ['Total Orders', 'New Customers', 'Revenue Count', 'Product Sold', 'Product Revenue Share', 'Product Refund Rate']
const percentIcon = ['Product Sold', 'Product Revenue Share', 'Product Refund Rate']
export function ReportsKPICard({ cardList, style }: { cardList: card[], style?: string | undefined }) {
    return (
        <div className={`flex gap-2 justify-between items-center ${style}`}>
            {cardList.map((card) => {
                return (
                    <div
                        key={Math.random() * 999999999}
                        className='flex flex-1 gap-4 itmes-start p-6 bg-white rounded-lg shadow shadow-gray-300'
                    >
                        <div
                            className={`flex items-center justify-center rounded-full w-15 h-15 ${card.backgroundColor} text-3xl`}
                        >
                            {card.icon}
                        </div>

                        <div className='w-[80%]'>
                            <h2 className='text-[16px] text-gray-500 font-bold'>
                                {card.title}
                            </h2>
                            <p className='text-3xl font-bold'>{noDisplayCoinIcon.includes(card.title) ? "" : "$"}{card.data?.current_value ?? "  -"}{percentIcon.includes(card.title) && "%"}</p>
                            <div className="flex gap-2 items-center">
                                <p className='text-sm font-bold text-slate-500 line-clamp-1'>
                                    {card.subContent ? card.subContent : " vs. previous period"}
                                </p>
                                <div className="flex items-center">
                                    {Number(card.data.rate) < 0 ? <TiArrowSortedDown className={downIcon} /> : <IoMdArrowDropup className={upIcon} />}
                                    <p className={`${Number(card.data.rate) < 0 ? "text-red-500" : "text-green-500"} text-sm font-bold`}>{card.data.rate}%</p>
                                </div>
                            </div>

                        </div>
                    </div>
                )
            })}
        </div>
    )
}
import { ReactNode } from "react"
type card = {
    icon: ReactNode
    title: string
    data: number | undefined | string
    backgroundColor: string
}


export default function OrderStatisticsCard({ props }: { props: card }) {

    return (
        <div
            key={props.title}
            className='flex w-[24%]  gap-4 itmes-start p-6 bg-white rounded-lg shadow shadow-gray-300'
        >
            <div
                className={`flex items-center justify-center rounded-full w-15 h-15 ${props.backgroundColor} text-3xl`}
            >
                {props.icon}
            </div>

            <div className='w-[80%]'>
                <h2 className='text-[16px] text-gray-500 font-bold'>
                    {props.title}
                </h2>
                <p className='text-3xl font-bold'>{props.title === 'Total Spent' || props.title === 'Avg Price' ? `NT$ ${props.data}` : props.data}</p>
            </div>
        </div>
    )

}
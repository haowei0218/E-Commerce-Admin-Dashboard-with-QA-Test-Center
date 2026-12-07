import { FaCircle } from "react-icons/fa6"

type statusCard = {
    title: string
    style: string
    value: number
}


export default function StatusCardList({ statusCardList }: { statusCardList: statusCard[] }) {
    return statusCardList.map((card) => {
        return (
            <div className='border border-gray-200 rounded-md flex gap-2 justify-start p-1' key={card.title}>
                <div className='py-1'>
                    <FaCircle className={card.style} />
                </div>
                <div className='flex flex-col justify-start'>
                    <p className={`${card.style} items-start font-bold`}>{card.title}</p>
                    <p className='font-bold text-xl text-black'>{card.value}</p>
                </div>
            </div>
        )
    })
}
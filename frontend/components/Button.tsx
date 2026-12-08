import { CgExport } from "react-icons/cg"
import Link from "next/link"
import { FaPlus } from "react-icons/fa6"
import { exportButtonHover } from "@/app/style"
export function ExportButton({ exportFn }: { exportFn: () => void }) {
    return (
        <button className='flex justify-center items-center p-2 h-10 rounded-lg gap-2 font-medium border border-blue-500 text-blue-500  bg-white hover:text-white hover:bg-blue-500 hover:cursor-pointer' onClick={exportFn}>
            <CgExport />
            Export
        </button>
    )
}

export function CreateLink({ link, buttonName }: { link: string, buttonName: string }) {
    return (
        <Link
            className={`flex justify-center items-center py-2 px-4 h-10  rounded-lg font-normal text-lg  gap-3 border border-blue-500 bg-white text-blue-500 ${exportButtonHover}`}
            href={link}
        >
            <FaPlus />
            {buttonName}
        </Link>
    )
}
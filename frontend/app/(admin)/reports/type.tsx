import { ReactNode } from "react"
export type card = {
    icon: ReactNode
    title: string
    data: { current_value: number | undefined, rate: number | undefined }
    backgroundColor: string
}
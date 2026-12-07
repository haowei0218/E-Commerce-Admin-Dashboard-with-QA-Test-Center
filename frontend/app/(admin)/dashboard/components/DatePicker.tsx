"use client"

import * as React from "react"
import { addDays, format } from "date-fns"
import { CalendarIcon } from "lucide-react"
import { type DateRange } from "react-day-picker"

import { Button } from "@/components/ui/button"
import { Calendar } from "@/components/ui/calendar"
import { Field, FieldLabel } from "@/components/ui/field"
import {
    Popover,
    PopoverContent,
    PopoverTrigger,
} from "@/components/ui/popover"

export function DatePicker({ date, dateController, title }: { date: Date | undefined, dateController: React.Dispatch<React.SetStateAction<Date | undefined>>, title: string }) {


    return (
        <Field className="mx-auto w-50">
            <Popover>
                <PopoverTrigger render={<Button variant="outline" id="date-picker-range" className="w-50 h-11  text-blue-500 px-4 font-bold text-md hover:cursor-pointer appearance-none border-none"><CalendarIcon data-icon="inline-start" />{date ? (

                    format(date, "LLL dd, y")

                ) : (
                    <span>{title}</span>
                )}</Button>} />
                <PopoverContent className="w-auto bg-white p-0" align="start">
                    <Calendar
                        mode="single"
                        defaultMonth={date}
                        selected={date}
                        onSelect={dateController}
                    
                    />
                </PopoverContent>
            </Popover>
        </Field>
    )
}

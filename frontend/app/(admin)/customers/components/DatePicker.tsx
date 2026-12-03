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

export function DatePickerWithRange({ date, dateController }: { date: DateRange | undefined, dateController: React.Dispatch<React.SetStateAction<DateRange | undefined>> }) {


    return (
        <Field className="mx-auto w-full">
            <FieldLabel htmlFor="date-picker-range " className="font-bold  text-[16px] text-black">Date Picker Range</FieldLabel>
            <Popover>
                <PopoverTrigger render={<Button variant="outline" id="date-picker-range" className="w-full !h-10 border  border-gray-300 rounded-lg px-4 font-bold text-md bg-white appearance-none focus:outline-none focus:ring-0 focus:border-gray-300"><CalendarIcon data-icon="inline-start" />{date?.from ? (
                    date.to ? (
                        <>
                            {format(date.from, "LLL dd, y")} -{" "}
                            {format(date.to, "LLL dd, y")}
                        </>
                    ) : (
                        format(date.from, "LLL dd, y")
                    )
                ) : (
                    <span>Pick a date</span>
                )}</Button>} />
                <PopoverContent className="w-auto bg-white p-0" align="start">
                    <Calendar
                        mode="range"
                        defaultMonth={date?.from}
                        selected={date}
                        onSelect={dateController}
                        numberOfMonths={2}
                    />
                </PopoverContent>
            </Popover>
        </Field>
    )
}

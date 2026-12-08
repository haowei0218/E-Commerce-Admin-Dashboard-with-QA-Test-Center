"use client"

import { Dispatch, SetStateAction } from "react"

import {
    Pagination,
    PaginationContent,
    PaginationItem,
    PaginationLink,
    PaginationPrevious,
    PaginationNext,
    PaginationEllipsis,
} from "@/components/ui/pagination"

type PageItem = number | "start-ellipsis" | "end-ellipsis"
export const PAGE_SIZE = 9

function getPaginationPages(
    currentPage: number,
    totalPage: number
): PageItem[] {

    if (totalPage <= 7) {
        return Array.from(
            { length: totalPage },
            (_, index) => index + 1
        )
    }

    if (currentPage <= 4) {
        return [1, 2, 3, 4, 5, "end-ellipsis", totalPage]
    }

    if (currentPage >= totalPage - 3) {
        return [
            1,
            "start-ellipsis",
            totalPage - 4,
            totalPage - 3,
            totalPage - 2,
            totalPage - 1,
            totalPage
        ]
    }

    return [
        1,
        "start-ellipsis",
        currentPage - 1,
        currentPage,
        currentPage + 1,
        "end-ellipsis",
        totalPage
    ]
}

export default function UsePagination({
    setPageFn,
    PAGE,
    totalPage
}: {
    setPageFn: Dispatch<SetStateAction<number>>
    PAGE: number
    totalPage: number
}) {

    if (totalPage <= 0) return null

    const pages = getPaginationPages(PAGE, totalPage)

    return (
        <Pagination className="w-auto mx-0">
            <PaginationContent className="gap-2">

                {/* Previous Page */}
                <PaginationItem>
                    <PaginationPrevious
                        href="#"
                        aria-disabled={PAGE <= 1}
                        tabIndex={PAGE <= 1 ? -1 : 0}
                        onClick={(e) => {
                            e.preventDefault()

                            if (PAGE > 1) {
                                setPageFn(prev => prev - 1)
                            }
                        }}
                        className={PAGE <= 1
                            ? "pointer-events-none opacity-40"
                            : "cursor-pointer"
                        }
                    />
                </PaginationItem>

                {/* Page Numbers */}
                {pages.map((pageNumber) => {

                    if (typeof pageNumber !== "number") {
                        return (
                            <PaginationItem key={pageNumber}>
                                <PaginationEllipsis />
                            </PaginationItem>
                        )
                    }

                    return (
                        <PaginationItem key={pageNumber}>
                            <PaginationLink
                                href="#"
                                isActive={PAGE === pageNumber}
                                onClick={(e) => {
                                    e.preventDefault()
                                    setPageFn(pageNumber)
                                }}
                                className={`
                                    transition-colors
                                    w-10 h-10
                                    ${PAGE === pageNumber
                                        ? "bg-blue-600 text-white hover:bg-blue-700 hover:text-white"
                                        : "bg-white border border-gray-300 text-gray-600 hover:bg-gray-100"
                                    }
                                `}
                            >
                                {pageNumber}
                            </PaginationLink>
                        </PaginationItem>
                    )
                })}

                {/* Next Page */}
                <PaginationItem>
                    <PaginationNext
                        href="#"
                        aria-disabled={PAGE >= totalPage}
                        tabIndex={PAGE >= totalPage ? -1 : 0}
                        onClick={(e) => {
                            e.preventDefault()

                            if (PAGE < totalPage) {
                                setPageFn(prev => prev + 1)
                            }
                        }}
                        className={PAGE >= totalPage
                            ? "pointer-events-none opacity-40"
                            : "cursor-pointer"
                        }
                    />
                </PaginationItem>

            </PaginationContent>
        </Pagination>
    )
}
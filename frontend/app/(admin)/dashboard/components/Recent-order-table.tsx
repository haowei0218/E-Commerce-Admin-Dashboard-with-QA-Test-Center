import type { order as Order } from "@/type/orders/base.type";
import type { AppRouterInstance } from "next/dist/shared/lib/app-router-context.shared-runtime";
import { formatDate } from "@/lib/utils";
type HeaderProps = {
    headerName: string;
    style: string;
};




const orderStatusStyle: Record<string, string> = {
    pending: "bg-amber-100 text-amber-700",
    processing: "bg-blue-100 text-blue-700",
    completed: "bg-green-100 text-green-700",
    cancelled: "bg-red-100 text-red-700",
};

const cellClass = "px-2 py-3 align-middle";
const idClass = "block max-w-[150px] truncate text-xs text-gray-500";

function StatusBadge({
    status,
    styles,
}: {
    status: string;
    styles: Record<string, string>;
}) {
    return (
        <span
            className={`inline-flex min-w-[90px] items-center justify-center whitespace-nowrap rounded-md px-3 py-1 text-sm font-medium ${styles[status] ?? "bg-gray-200 text-gray-600"
                }`}
        >
            {status}
        </span>
    );
}




type recentOrderRowProps = {
    order_number: string
    order_status: string
    total_amount: number
    created_at: string
    customer: string
}

type OrdersTableRowProps = {
    order: recentOrderRowProps;
};

type OrdersTableProps = {
    orders: recentOrderRowProps[];
    headers: HeaderProps[];
};
export function OrdersTableRow({ order }: OrdersTableRowProps) {
    return (
        <tr className="border-b border-gray-200 transition-colors hover:bg-gray-50">
            <td className={cellClass}>
                <span className={idClass} title={order.order_number}>{order.order_number}</span>
            </td>

            <td className={cellClass}>
                <span className="inline-block whitespace-nowrap rounded-md bg-gray-200 px-2 py-1 text-sm text-gray-600">
                    {order.customer}
                </span>
            </td>

            <td className={cellClass}>
                <span className="whitespace-nowrap text-sm font-semibold">
                    NTD${order.total_amount}
                </span>
            </td>
            <td className={cellClass}>
                <StatusBadge status={order.order_status} styles={orderStatusStyle} />
            </td>

            <td className={cellClass}>
                <span className={idClass} >
                    {formatDate(order.created_at) ?? ""}
                </span>
            </td>
        </tr>
    );
}

export function RecentOrderTable({ orders, headers }: OrdersTableProps) {
    return (
        <div className="w-full overflow-x-auto rounded-lg border border-gray-200">
            <table className="w-full min-w-[1000px] table-auto">
                <thead className="bg-gray-50">
                    <tr>
                        {headers.map(({ headerName }) => (
                            <th
                                key={headerName}
                                scope="col"
                                className="whitespace-nowrap px-4 py-3 text-left text-sm font-bold text-gray-600"
                            >
                                {headerName}
                            </th>
                        ))}
                    </tr>
                </thead>

                <tbody className="bg-white">
                    {orders?.map((order) => (
                        <OrdersTableRow key={order.order_number} order={order} />
                    ))}
                </tbody>
            </table>
        </div>
    );
}
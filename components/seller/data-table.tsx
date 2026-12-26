"use client";

import { useRouter } from "next/navigation";
import type { ReactNode } from "react";
import { Skeleton } from "@/components/ui/skeleton";

export type Column<T> = {
  header: string;
  cell: (row: T) => ReactNode;
  align?: "right";
};

type DataTableProps<T extends { _id: string }> = {
  columns: Column<T>[];
  rows: T[];
  isLoading?: boolean;
  error: string | null;
  emptyMessage: string;
  onRetry?: () => void;
  compact?: boolean;
};

export const DataTable = <T extends { _id: string }>({
  columns,
  rows,
  isLoading,
  error,
  emptyMessage,
  onRetry,
  compact,
}: DataTableProps<T>) => {
  const router = useRouter();
  const retry = onRetry ?? (() => router.refresh());

  return (
    <div className="mt-4 overflow-x-auto">
      <table
        className={`w-full border-collapse text-left text-[13.5px] ${compact ? "" : "min-w-[680px]"}`}
      >
        <thead>
          <tr className="border-b border-[#E2E8F0] bg-[#F8FAFC] text-[12px] font-semibold text-[#475569]">
            {columns.map((column) => (
              <th
                key={column.header}
                className={`px-4 py-3 ${column.align === "right" ? "text-right" : ""}`}
              >
                {column.header}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {isLoading ? (
            [1, 2, 3].map((row) => (
              <tr key={row} className="border-b border-[#F1F5F9]">
                <td colSpan={columns.length} className="px-4 py-3">
                  <Skeleton className="h-5 w-full" />
                </td>
              </tr>
            ))
          ) : error || rows.length === 0 ? (
            <tr>
              <td
                colSpan={columns.length}
                className="px-4 py-10 text-center text-[13.5px] text-[#64748B]"
              >
                <p>{error || emptyMessage}</p>
                {error && (
                  <button
                    type="button"
                    onClick={retry}
                    className="mt-2 cursor-pointer text-[13px] font-semibold text-[#0D7A6F] hover:underline"
                  >
                    Try again
                  </button>
                )}
              </td>
            </tr>
          ) : (
            rows.map((row) => (
              <tr key={row._id} className="border-b border-[#F1F5F9]">
                {columns.map((column) => (
                  <td
                    key={column.header}
                    className={`px-4 py-3 text-[#0F172A] ${column.align === "right" ? "text-right" : ""}`}
                  >
                    {column.cell(row)}
                  </td>
                ))}
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
};

"use client"
import {
  Table,
  TableBody,
  TableCell,
  TableColumn,
  TableHeader,
  TableRow,
  Tooltip,
  getKeyValue,
} from "@nextui-org/react"
import { IoIosInformationCircleOutline } from "react-icons/io"
import { DetailedPlanTableColumns, DetailedPlanTableRows } from "./tablesContent"
import { FaCheck } from "react-icons/fa"

interface DetailedPlanTableProps {
  columns: DetailedPlanTableColumns[]
  rows: DetailedPlanTableRows[]
  title: string
}

type ValidKeys = "key" | "feature" | "free" | "starter" | "professional" | "business"

const DetailedPlanTable = ({ columns, rows, title }: DetailedPlanTableProps) => {
  return (
    <>
      <div className="flex w-full flex-col items-start justify-start border-b-2 border-[var(--color-highlight)] p-4 backdrop-blur-lg">
        <h2 className="text-3xl font-bold text-white dark:text-white">{title}</h2>
      </div>
      <Table aria-label="Compare Plans" className="mb-4 text-white dark" shadow="lg">
        <TableHeader>
          {columns.map((column) => (
            <TableColumn key={column.key} className={column.key === "feature" ? "font-bold" : "text-center"}>
              {column.label}
            </TableColumn>
          ))}
        </TableHeader>
        <TableBody>
          {rows.map((row: DetailedPlanTableRows) => (
            <TableRow
              className="transition-colors duration-200 ease-in-out hover:bg-[var(--color-highlight)] hover:text-[var(--color-background)]"
              key={row.key}
            >
              {columns.map((column) => (
                <TableCell
                  key={column.key}
                  className={`first:flex first:items-center first:gap-2 first:rounded-l-lg first:pl-4 last:rounded-r-lg last:pr-4
                            ${column.key === "feature" ? "font-bold text-white" : "text-center"}`}
                >
                  {getKeyValue(row, column.key as ValidKeys) === true ? (
                    <span className="flex items-center justify-center font-extrabold">
                      <FaCheck />
                    </span>
                  ) : getKeyValue(row, column.key as ValidKeys) === false ? (
                    <span className="font-extralight text-gray-500">-</span>
                  ) : (
                    getKeyValue(row, column.key as ValidKeys)
                  )}
                  {row.description && column.key === "feature" && (
                    <Tooltip
                      content={row.description}
                      placement="top"
                      className="max-w-[200px] rounded-lg bg-[var(--color-background)] p-2 text-white dark:text-white"
                    >
                      <div className="flex items-center justify-center">
                        <IoIosInformationCircleOutline />
                      </div>
                    </Tooltip>
                  )}
                </TableCell>
              ))}
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </>
  )
}

export default DetailedPlanTable

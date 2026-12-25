"use client"

import { Bar, BarChart, CartesianGrid, XAxis } from "recharts"

import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
  type ChartConfig,
} from "@/components/ui/chart"



const chartConfig = {
  count: {
    label: "count",
    color: "#2563eb",
  },
} satisfies ChartConfig

import type {Category} from "@/types/category"

type Props = {
  categories: Category[]
}

export default function DashboardCharts({ categories }: Props) {
const months = [
  { month: "January", count: 0 },
  { month: "February", count: 0 },
  { month: "March", count: 0 },
  { month: "April", count: 0 },
  { month: "May", count: 0 },
  { month: "June", count: 0 },
  { month: "July", count: 0 },
  { month: "August", count: 0 },
  { month: "September", count: 0 },
  { month: "October", count: 0 },
  { month: "November", count: 0 },
  { month: "December", count: 0 },
]

const currentYear = new Date().getFullYear()

    /* nested arrays of objects. */
  /* navigating nested data structures. */
  categories.forEach((category) => {
    console.log("record", category.history)
    category.history.forEach((item) => {

      const monthIndex = new Date(item.date).getMonth()
      const recordYear = new Date(item.date).getFullYear()
      
      if (currentYear === recordYear) {
          /* Monthly aggregation */
         months[monthIndex].count += item.count
      }

    })
  })
console.log("Monthly totals:", months)


  return (
    <>
      <div>
        <h2>Chart</h2>
        <ChartContainer
          config={chartConfig}
          className="rounded-2xlp-5 min-h-[250px] w-[800px]"
        >
          <BarChart accessibilityLayer data={months}>
            <CartesianGrid className="" vertical={false} />
            <XAxis
              dataKey="month"
              tickLine={false}
              tickMargin={5}
              axisLine={true}
              tickFormatter={(value) => value.slice(0, 3)}
            />
            <ChartTooltip cursor={false} content={<ChartTooltipContent />} />
            <Bar dataKey="count" fill="var(--color-count)" radius={5} />
          </BarChart>
        </ChartContainer>
      </div>
    </>
  )
}

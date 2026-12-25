"use client"

import { Bar, BarChart, CartesianGrid, XAxis } from "recharts"

import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
  type ChartConfig,
} from "@/components/ui/chart"
import type {Category} from "@/types/category"
const weekDays = [
  { day: "Monday" },
  { day: "Tuesday" },
  { day: "Wednesday" },
  { day: "Thursday" },
  { day: "Friday" },
  { day: "Saturday" },
  { day: "Sunday" },
]

const chartConfig = {
  count: {
    label: "count",
    color: "#2563eb",
  },
} satisfies ChartConfig


type Props = {
  selectedCategory: Category
}

export default function CategoryChart({ selectedCategory } : Props) {
  const currentDate = new Date()

  const startOfWeek = new Date(currentDate)
  startOfWeek.setDate(startOfWeek.getDate() - ((startOfWeek.getDay() + 6) % 7))
  startOfWeek.setHours(0, 0, 0, 0)

  const endOfWeek = new Date(startOfWeek)
  endOfWeek.setDate(endOfWeek.getDate() + 6)
  endOfWeek.setHours(23, 59, 59.999)
  
  const chartData = weekDays.map((data) => {
    const day = data.day
    const count =
      selectedCategory.history.find((record) => {
        const recordDate = new Date(record.date)
        if (recordDate >= startOfWeek && recordDate <= endOfWeek) {
          if (
            new Date(record.date).toLocaleDateString("en-US", {
              weekday: "long",
            }) === day
          ) {
            return true
          } else {
            return false
          }
        } else {
          return false
        }
      })
    return { day: day, count: count?.count ?? 0 }
  })
  console.log(chartData)
  return (
    <>
      <div>
        <h2>Chart</h2>
        <ChartContainer
          config={chartConfig}
          className="rounded-2xlp-5 min-h-[250px] w-[800px]"
        >
          {/* <BarChart accessibilityLayer data={chartData}> */}
          <BarChart accessibilityLayer data={chartData}>
            <CartesianGrid className="" vertical={false} />

            <XAxis
              dataKey="day"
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

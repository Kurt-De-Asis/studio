"use client"

import { Bar, BarChart, ResponsiveContainer, XAxis, YAxis, Tooltip } from "recharts"
import { ChartContainer, ChartTooltipContent } from "@/components/ui/chart"
import { mockSustainabilityData } from "@/lib/data"

const chartConfig = {
  refills: {
    label: "Refills (mL)",
    color: "hsl(var(--primary))",
  },
}

export function SustainabilityChart() {
  return (
    <ResponsiveContainer width="100%" height={350}>
      <BarChart data={mockSustainabilityData.monthlyRefills}>
        <XAxis
          dataKey="month"
          stroke="#888888"
          fontSize={12}
          tickLine={false}
          axisLine={false}
        />
        <YAxis
          stroke="#888888"
          fontSize={12}
          tickLine={false}
          axisLine={false}
          tickFormatter={(value) => `${value / 1000}L`}
        />
        <Tooltip
          content={<ChartTooltipContent />}
          cursor={{ fill: "hsl(var(--accent) / 0.3)" }}
        />
        <Bar dataKey="refills" fill="var(--color-refills)" radius={[4, 4, 0, 0]} />
      </BarChart>
    </ResponsiveContainer>
  )
}

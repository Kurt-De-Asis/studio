"use client"

import { Bar, BarChart, ResponsiveContainer, XAxis, YAxis, Tooltip } from "recharts"
import { ChartContainer, ChartTooltipContent } from "@/components/ui/chart"

type SustainabilityChartProps = {
  data: { month: string; refills: number }[];
}

export function SustainabilityChart({ data }: SustainabilityChartProps) {
    if (!data || data.length === 0) {
    return (
        <div className="flex items-center justify-center h-[350px]">
            <p className="text-muted-foreground">No refill data yet.</p>
        </div>
    )
  }
  return (
    <ResponsiveContainer width="100%" height={350}>
      <BarChart data={data}>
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

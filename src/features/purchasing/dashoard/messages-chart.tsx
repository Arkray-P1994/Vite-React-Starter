'use client'

import {
  CartesianGrid,
  LabelList,
  Line,
  LineChart,
  XAxis,
  YAxis,
} from 'recharts'

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card'
import {
  type ChartConfig,
  ChartContainer,
  ChartLegend,
  ChartLegendContent,
  ChartTooltip,
  ChartTooltipContent,
} from '@/components/ui/chart'

export const description = 'A multiple line chart'

const chartConfig = {
  visitors: {
    label: 'Messages',
  },
  count_u1: {
    label: 'Message 10 ',
    color: 'var(--chart-5)',
  },
  count_u2: {
    label: 'Message 15',
    color: 'var(--chart-2)',
  },
  count_u3: {
    label: 'Message 20',
    color: 'var(--chart-3)',
  },
} satisfies ChartConfig

type Message = {
  date: string | Date
  count_u1: number
  count_u2: number
  count_u3: number
}

export function ChartAreaInteractive({ chartData }: { chartData: Message[] }) {
  return (
    <Card className="pt-0 gap-1">
      <CardHeader className="flex items-center gap-2 space-y-0 border-b py-5 sm:flex-row">
        <div className="grid flex-1 p-0 gap-1">
          <CardTitle>Messages Chart</CardTitle>
          <CardDescription>
            Displays the total number of uploaded messages per day within the
            last 11 days.
          </CardDescription>
        </div>
      </CardHeader>
      <CardContent className="px-2 pt-4 sm:px-1 sm:pt-2">
        <ChartContainer
          config={chartConfig}
          className="aspect-auto h-[250px] w-full"
        >
          <LineChart
            accessibilityLayer
            data={chartData}
            margin={{
              top: 40,
              left: 12,
              right: 12,
            }}
          >
            <CartesianGrid vertical={false} />
            <XAxis
              dataKey="date"
              tickLine={false}
              axisLine={false}
              tickMargin={8}
              minTickGap={32}
              tickFormatter={(value) => {
                const date = new Date(value)
                return date.toLocaleDateString('en-US', {
                  month: 'short',
                  day: 'numeric',
                })
              }}
            />
            <YAxis tickLine={false} axisLine={false} tickMargin={10} />
            <ChartTooltip
              content={<ChartTooltipContent />}
              cursor={false}
              defaultIndex={1}
            />
            <Line
              dataKey="count_u1"
              type="linear"
              stroke="var(--color-count_u1)"
              strokeWidth={2}
              dot={true}
            >
              <LabelList
                position="top"
                offset={10}
                className="fill-foreground "
                fontSize={10}
              />
            </Line>
            <Line
              dataKey="count_u2"
              type="linear"
              stroke="var(--color-count_u2)"
              strokeWidth={2}
              dot={true}
            >
              <LabelList
                position="top"
                offset={10}
                className="fill-foreground"
                fontSize={10}
              />
            </Line>
            <Line
              dataKey="count_u3"
              type="linear"
              stroke="var(--color-count_u3)"
              strokeWidth={2}
              dot={true}
            >
              <LabelList
                position="top"
                offset={10}
                className="fill-foreground"
                fontSize={10}
              />
            </Line>
            <ChartLegend content={<ChartLegendContent />} />
          </LineChart>
        </ChartContainer>
      </CardContent>
    </Card>
  )
}

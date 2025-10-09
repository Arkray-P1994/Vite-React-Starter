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

const chartData = [
  {
    date: '2025-09-23',
    count_u1: 2078,
    count_u2: 763,
    count_u3: 395,
  },
  {
    date: '2025-09-24',
    count_u1: 2044,
    count_u2: 753,
    count_u3: 392,
  },
  {
    date: '2025-09-25',
    count_u1: 1965,
    count_u2: 750,
    count_u3: 392,
  },
  {
    date: '2025-09-26',
    count_u1: 2024,
    count_u2: 737,
    count_u3: 458,
  },
  {
    date: '2025-09-30',
    count_u1: 2029,
    count_u2: 1018,
    count_u3: 402,
  },
  {
    date: '2025-10-01',
    count_u1: 2087,
    count_u2: 966,
    count_u3: 402,
  },
  {
    date: '2025-10-02',
    count_u1: 1554,
    count_u2: 832,
    count_u3: 1692,
  },
  {
    date: '2025-10-03',
    count_u1: 1496,
    count_u2: 813,
    count_u3: 1678,
  },
  {
    date: '2025-10-04',
    count_u1: 1576,
    count_u2: 748,
    count_u3: 1458,
  },
  {
    date: '2025-10-06',
    count_u1: 1580,
    count_u2: 748,
    count_u3: 1457,
  },
  {
    date: '2025-10-07',
    count_u1: 1588,
    count_u2: 737,
    count_u3: 1418,
  },
]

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

export function ChartAreaInteractive() {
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
            />{' '}
            <YAxis tickLine={false} axisLine={false} tickMargin={10} />{' '}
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
      {/* <CardFooter>
        <div className="flex w-full items-start gap-2 text-sm">
          <div className="grid gap-2">
            <div className="flex items-center gap-2 leading-none font-medium">
              Trending up by 5.2% this date <TrendingUp className="h-4 w-4" />
            </div>
            <div className="text-muted-foreground flex items-center gap-2 leading-none">
              Showing total visitors for the last 6 months
            </div>
          </div>
        </div>
      </CardFooter> */}
    </Card>
  )
}

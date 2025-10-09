'use client'

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table'

const vendorData = [
  {
    vendor_name: 'ARKRAY Factory Inc.',
    within1week: { USD: 0, JPY: 0, PHP: 0 },
    morethan1week: { USD: -442.16, JPY: 0, PHP: 0 },
  },
  {
    vendor_name: 'ARKRAY Factory Pinghu Inc',
    within1week: { USD: 0, JPY: 0, PHP: 0 },
    morethan1week: { USD: -73.67, JPY: 0, PHP: 0 },
  },
  {
    vendor_name: 'ARKRAY Industry West, Inc.',
    within1week: { USD: 0, JPY: 0, PHP: 0 },
    morethan1week: { USD: -250698.86, JPY: 0, PHP: 0 },
  },
  {
    vendor_name: 'CSKT LIMITED',
    within1week: { USD: 0, JPY: 0, PHP: 0 },
    morethan1week: { USD: 780.45, JPY: 0, PHP: 0 },
  },
  {
    vendor_name: 'HYS Metal Plastic and Electronics',
    within1week: { USD: 0, JPY: 0, PHP: 0 },
    morethan1week: { USD: -19334.75, JPY: 0, PHP: 0 },
  },
  {
    vendor_name: 'IIDA ELECTRONICS (S) PTE. LTD.',
    within1week: { USD: 0, JPY: 0, PHP: 0 },
    morethan1week: { USD: -521.48, JPY: 0, PHP: 0 },
  },
  {
    vendor_name: 'KANEPACKAGE PHIL., INC.',
    within1week: { USD: 0, JPY: 0, PHP: 0 },
    morethan1week: { USD: -21.91, JPY: 0, PHP: 0 },
  },
  {
    vendor_name: 'OKABE NIKOH CORPORATION',
    within1week: { USD: 0, JPY: 0, PHP: 0 },
    morethan1week: { USD: -2439.38, JPY: 0, PHP: 0 },
  },
  {
    vendor_name: 'PARTS SEIKO PHILIPPINES, INC.',
    within1week: { USD: 0, JPY: 0, PHP: 0 },
    morethan1week: { USD: -2259, JPY: 0, PHP: 0 },
  },
  {
    vendor_name: 'SHINSEI PRINTING PHILS. INC.',
    within1week: { USD: 0, JPY: 0, PHP: 0 },
    morethan1week: { USD: 0, JPY: 0, PHP: 0 },
  },
  {
    vendor_name: 'ＡＦＣ（機器）品目無し',
    within1week: { USD: 0, JPY: 0, PHP: 0 },
    morethan1week: { USD: 800, JPY: 0, PHP: 0 },
  },
  {
    vendor_name: 'Arkray Factory Konan Reagent',
    within1week: { USD: 0, JPY: 0, PHP: 0 },
    morethan1week: { USD: 0, JPY: 965280, PHP: 0 },
  },
  {
    vendor_name: 'MICRO PRECISION CALIBRATION INC',
    within1week: { USD: 0, JPY: 0, PHP: 0 },
    morethan1week: { USD: 0, JPY: 0, PHP: 10800 },
  },
]

function formatCurrency(amount: number, currency: string): string {
  const formatted = new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency,
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(Math.abs(amount))

  // put negative sign after the currency symbol
  return amount < 0 ? `-${formatted}` : formatted
}

function getCurrencyColor(amount: number): string {
  if (amount < 0) return 'text-red-600 dark:text-red-400 font-semibold'
  if (amount > 0) return 'text-emerald-600 dark:text-emerald-400 font-medium'
  return 'text-muted-foreground'
}

export default function VendorPaymentPage() {
  return (
    <Card className="shadow-lg gap-0">
      <CardHeader className=" border-b ">
        <CardTitle>Payables Aging by Vendor</CardTitle>
      </CardHeader>
      <CardContent className="p-0">
        <div className="overflow-x-auto">
          <Table>
            <TableHeader>
              <TableRow className="bg-muted/50">
                <TableHead className="w-[200px] font-semibold md:w-[250px]">
                  Vendor Name
                </TableHead>
                <TableHead
                  className="border-l bg-blue-50 text-center font-semibold dark:bg-blue-950/30"
                  colSpan={3}
                >
                  <div className="flex items-center justify-center gap-2">
                    <span className="h-2 w-2 rounded-full bg-blue-500" />
                    Within 1 Week
                  </div>
                </TableHead>
                <TableHead
                  className="border-l bg-amber-50 text-center font-semibold dark:bg-amber-950/30"
                  colSpan={3}
                >
                  <div className="flex items-center justify-center gap-2">
                    <span className="h-2 w-2 rounded-full bg-amber-500" />
                    More than 1 Week
                  </div>
                </TableHead>
              </TableRow>
              <TableRow className="bg-muted/30">
                <TableHead className="h-10"></TableHead>
                <TableHead className="border-l bg-blue-50/50 text-right font-medium dark:bg-blue-950/20">
                  USD
                </TableHead>
                <TableHead className="bg-blue-50/50 text-right font-medium dark:bg-blue-950/20">
                  JPY
                </TableHead>
                <TableHead className="bg-blue-50/50 text-right font-medium dark:bg-blue-950/20">
                  PHP
                </TableHead>
                <TableHead className="border-l bg-amber-50/50 text-right font-medium dark:bg-amber-950/20">
                  USD
                </TableHead>
                <TableHead className="bg-amber-50/50 text-right font-medium dark:bg-amber-950/20">
                  JPY
                </TableHead>
                <TableHead className="bg-amber-50/50 text-right font-medium dark:bg-amber-950/20">
                  PHP
                </TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {vendorData.map((vendor, index) => (
                <TableRow
                  key={index}
                  className="hover:bg-muted/50 transition-colors"
                >
                  <TableCell className="font-medium">
                    {vendor.vendor_name}
                  </TableCell>
                  <TableCell
                    className={`border-l text-right tabular-nums ${getCurrencyColor(vendor.within1week.USD)}`}
                  >
                    {formatCurrency(vendor.within1week.USD, 'USD')}
                  </TableCell>
                  <TableCell
                    className={`text-right tabular-nums ${getCurrencyColor(vendor.within1week.JPY)}`}
                  >
                    {formatCurrency(vendor.within1week.JPY, 'JPY')}
                  </TableCell>
                  <TableCell
                    className={`text-right tabular-nums ${getCurrencyColor(vendor.within1week.PHP)}`}
                  >
                    {formatCurrency(vendor.within1week.PHP, 'PHP')}
                  </TableCell>
                  <TableCell
                    className={`border-l text-right tabular-nums ${getCurrencyColor(vendor.morethan1week.USD)}`}
                  >
                    {formatCurrency(vendor.morethan1week.USD, 'USD')}
                  </TableCell>
                  <TableCell
                    className={`text-right tabular-nums ${getCurrencyColor(vendor.morethan1week.JPY)}`}
                  >
                    {formatCurrency(vendor.morethan1week.JPY, 'JPY')}
                  </TableCell>
                  <TableCell
                    className={`text-right tabular-nums ${getCurrencyColor(vendor.morethan1week.PHP)}`}
                  >
                    {formatCurrency(vendor.morethan1week.PHP, 'PHP')}
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
      </CardContent>
    </Card>
  )
}

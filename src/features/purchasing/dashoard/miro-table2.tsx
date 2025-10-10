import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table'
type Vendor = {
  remarks: string
  within1week: number
  morethan1week: number
}

export default function MiroTable2({ data }: { data: Vendor[] }) {
  return (
    <Card className="shadow-lg gap-0 min-h-full">
      <CardHeader className=" border-b ">
        <CardTitle>Payables Aging by Vendor</CardTitle>
      </CardHeader>
      <CardContent className="p-0">
        <div className="overflow-x-auto">
          <Table>
            <TableHeader>
              <TableRow className="bg-muted/50">
                <TableHead className="w-[250px] text-center">Remarks</TableHead>
                <TableHead className="border-l bg-blue-50 text-center font-semibold dark:bg-blue-950/30">
                  <div className="flex items-center justify-center gap-2">
                    <span className="h-2 w-2 rounded-full bg-blue-500" />
                    Within 1 Week
                  </div>
                </TableHead>
                <TableHead className="border-l bg-amber-50 text-center font-semibold dark:bg-amber-950/30">
                  <div className="flex items-center justify-center gap-2">
                    <span className="h-2 w-2 rounded-full bg-amber-500" />
                    More than 1 Week
                  </div>
                </TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {data.map((vendor: Vendor, index: number) => (
                <TableRow key={index}>
                  <TableCell className="font-medium text-center">
                    {vendor.remarks}
                  </TableCell>
                  <TableCell className="font-medium text-center">
                    {vendor.within1week}
                  </TableCell>
                  <TableCell className="font-medium text-center">
                    {vendor.morethan1week}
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

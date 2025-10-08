'use client'

import { useState } from 'react'
import type { UseFormReturn } from 'react-hook-form'
import { format } from 'date-fns'
import { CalendarIcon } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Calendar } from '@/components/ui/calendar'
import {
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form'
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from '@/components/ui/popover'
import { cn } from '@/lib/utils'
import type { LedgerFormValues } from '../../../Projects/ledger/src/features/ledger/libs/utils'

interface DatePickerProps {
  form: UseFormReturn<LedgerFormValues>
}

export function DatePicker({ form }: DatePickerProps) {
  const [calendarOpen, setCalendarOpen] = useState(false)

  return (
    <FormField
      control={form.control}
      name="date"
      render={({ field }) => (
        <FormItem className="flex flex-col">
          <FormLabel className="text-base font-semibold">Date</FormLabel>
          <Popover open={calendarOpen} onOpenChange={setCalendarOpen} modal>
            <PopoverTrigger asChild>
              <FormControl>
                <Button
                  variant="outline"
                  className={cn(
                    'w-full pl-3 border-muted-foreground h-10 text-left font-normal',
                    !field.value && 'text-muted-foreground',
                  )}
                >
                  {field.value ? (
                    format(field.value, 'PPP')
                  ) : (
                    <span>Pick a date</span>
                  )}
                  <CalendarIcon className="ml-auto h-4 w-4 opacity-50" />
                </Button>
              </FormControl>
            </PopoverTrigger>
            <PopoverContent className="w-auto p-0" align="start">
              <Calendar
                mode="single"
                selected={field.value}
                onSelect={(date) => {
                  field.onChange(date)
                  setCalendarOpen(false)
                }}
                captionLayout="dropdown"
              />
            </PopoverContent>
          </Popover>
          <FormDescription>Enter a Date</FormDescription>
          <FormMessage />
        </FormItem>
      )}
    />
  )
}

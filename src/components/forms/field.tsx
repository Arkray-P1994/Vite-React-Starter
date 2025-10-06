import {
  FormField,
  FormItem,
  FormLabel,
  FormControl,
  FormMessage,
  FormDescription,
} from '@/components/ui/form'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import type { Control, FieldValues, Path } from 'react-hook-form'

interface FieldProps<T extends FieldValues> {
  control: Control<T>
  name: Path<T>
  label: string
  placeholder?: string
  description?: string
  type?: 'text' | 'number' | 'email' | 'password'
  variant?: 'input' | 'textarea' | 'select'
  rows?: number
  options?: string[] // for select dropdown
}

export function Field<T extends FieldValues>({
  control,
  name,
  label,
  placeholder,
  description,
  type = 'text',
  variant = 'input',
  rows = 4,
  options = [],
}: FieldProps<T>) {
  return (
    <FormField
      control={control}
      name={name}
      render={({ field }) => (
        <FormItem>
          <FormLabel className="text-base font-semibold">{label}</FormLabel>
          <FormControl>
            {variant === 'textarea' ? (
              <Textarea
                placeholder={placeholder}
                rows={rows}
                {...field}
                className="min-h-24 text-base border-muted-foreground resize-none"
              />
            ) : variant === 'select' ? (
              <Select onValueChange={field.onChange} defaultValue={field.value}>
                <SelectTrigger className="w-full border-muted-foreground py-6">
                  <SelectValue placeholder={placeholder} />
                </SelectTrigger>
                <SelectContent>
                  {options.map((option) => (
                    <SelectItem
                      key={option}
                      value={option}
                      className="cursor-pointer"
                    >
                      {option}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            ) : (
              <Input
                type={type}
                placeholder={placeholder}
                {...field}
                className="h-12 text-base border-muted-foreground"
              />
            )}
          </FormControl>
          {description && <FormDescription>{description}</FormDescription>}
          <FormMessage />
        </FormItem>
      )}
    />
  )
}

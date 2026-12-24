import React from 'react';
import { format } from 'date-fns';
import { Calendar as CalendarIcon } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Calendar } from '@/components/ui/calendar';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import { cn } from '@/utils';

interface DateFilterProps {
  fromDate?: Date;
  toDate?: Date;
  setFromDate: (date?: Date) => void;
  setToDate: (date?: Date) => void;
  wrapperClass?: string;
  labelClass?: string;
  buttonClass?: string;
  popoverClass?: string;
  calendarClass?: string;
}

const DateFilter: React.FC<DateFilterProps> = ({
  fromDate,
  toDate,
  setFromDate,
  setToDate,
  wrapperClass,
  labelClass,
  buttonClass,
  popoverClass,
  calendarClass,
}) => {
  return (
    <div className={cn('flex items-center gap-1.5 sm:gap-3', wrapperClass)}>
      {/* FROM DATE */}
      <div className="flex flex-wrap justify-center items-center gap-1 sm:gap-2">
        <span className={cn('text-13 sm:text-sm font-semibold', labelClass)}>From</span>

        <Popover>
          <PopoverTrigger asChild>
            <Button
              variant="outline"
              className={cn(
                'px-2 justify-start gap-x-1.5 xs:gap-x-2 text-left font-normal rounded-md border-black',
                !fromDate && 'text-muted-foreground',
                buttonClass
              )}
            >
              <CalendarIcon className="h-4 w-4" />
              {fromDate ? format(fromDate, 'PPP') : <span>Pick a date</span>}
            </Button>
          </PopoverTrigger>

          <PopoverContent className={cn('w-auto p-0', popoverClass)} align="start">
            <Calendar
              mode="single"
              selected={fromDate}
              onSelect={(date) => {
                setFromDate(date);
                if (toDate && date && toDate > toDate) {
                  setToDate(undefined);
                }
              }}
              initialFocus
              className={calendarClass}
            />
          </PopoverContent>
        </Popover>
      </div>

      {/* TO DATE */}
      <div className="flex flex-wrap justify-center items-center gap-1 sm:gap-2">
        <span className={cn('text-13 sm:text-sm font-semibold', labelClass)}>To</span>

        <Popover>
          <PopoverTrigger asChild>
            <Button
              variant="outline"
              className={cn(
                'px-2 justify-start gap-x-1.5 xs:gap-x-2 text-left font-normal rounded-md border-black',
                !toDate && 'text-muted-foreground',
                buttonClass,
                ''
              )}
            >
              <CalendarIcon className="h-4 w-4" />
              {toDate ? format(toDate, 'PPP') : <span>Pick a date</span>}
            </Button>
          </PopoverTrigger>

          <PopoverContent className={cn('w-auto p-0', popoverClass)} align="start">
            <Calendar
              mode="single"
              selected={toDate}
              onSelect={setToDate}
              disabled={(date) => !!fromDate && date < fromDate}
              initialFocus
              className={calendarClass}
            />
          </PopoverContent>
        </Popover>
      </div>
    </div>
  );
};

export default DateFilter;

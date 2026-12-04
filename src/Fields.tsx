import { useState } from 'react'
import { parseDate, type CalendarDate } from '@internationalized/date'
import {
  Button,
  Calendar,
  CalendarCell,
  CalendarGrid,
  CalendarGridBody,
  CalendarGridHeader,
  CalendarHeaderCell,
  DateInput,
  DatePicker,
  DateSegment,
  Dialog,
  Group,
  Heading,
  Label,
  ListBox,
  ListBoxItem,
  Popover,
  Select,
  SelectValue,
} from 'react-aria-components'
import s from './Fields.module.css'

function Glyph({
  kind,
}: {
  kind: 'down' | 'left' | 'right' | 'calendar' | 'check'
}) {
  const paths = {
    down: 'm5 8 5 5 5-5',
    left: 'm12 5-5 5 5 5',
    right: 'm8 5 5 5-5 5',
    calendar:
      'M3 7h14M6 2v4m8-4v4M4 4h12a1 1 0 0 1 1 1v12a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V5a1 1 0 0 1 1-1z',
    check: 'm3 10 4 4 9-9',
  }
  return (
    <svg
      width="18"
      height="18"
      viewBox="0 0 20 20"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d={paths[kind]} />
    </svg>
  )
}

type Choice = { value: string; label: string }
export type FieldOverlay = {
  isOpen: boolean
  onOpenChange: (open: boolean) => void
}

export function SelectField({
  label,
  value,
  choices,
  onChange,
  overlay,
  onConfirm,
}: {
  label: string
  value: string
  choices: Choice[]
  onChange: (value: string) => void
  overlay?: FieldOverlay
  onConfirm?: () => void
}) {
  return (
    <Select
      className={overlay ? `${s.field} ${s.searchField}` : s.field}
      {...overlay}
      shouldCloseOnSelect={!onConfirm}
      selectedKey={'option:' + value}
      onSelectionChange={(key) => {
        if (typeof key === 'string') onChange(key.slice('option:'.length))
      }}
    >
      <Label className={overlay ? s.searchLabel : undefined}>{label}</Label>
      <Button className={s.trigger} data-dropdown-trigger>
        <SelectValue />
        <Glyph kind="down" />
      </Button>
      <Popover className={s.menu} placement="bottom start" offset={5}>
        <ListBox className={s.list}>
          {choices.map((item) => (
            <ListBoxItem
              key={item.value}
              id={'option:' + item.value}
              textValue={item.label}
              className={s.option}
              onPress={onConfirm}
            >
              {({ isSelected }) => (
                <>
                  {item.label}
                  {isSelected && <Glyph kind="check" />}
                </>
              )}
            </ListBoxItem>
          ))}
        </ListBox>
      </Popover>
    </Select>
  )
}

function asDate(raw: string): CalendarDate | null {
  try {
    return parseDate(raw)
  } catch {
    return null
  }
}

export function DateField({
  label,
  value,
  minimum,
  afterMinimum = false,
  onChange,
  overlay,
  onConfirm,
}: {
  label: string
  value: string
  minimum: string
  afterMinimum?: boolean
  onChange: (value: string) => void
  overlay?: FieldOverlay
  onConfirm?: () => void
}) {
  const [open, setOpen] = useState(false)
  const { isOpen, onOpenChange } = overlay ?? {
    isOpen: open,
    onOpenChange: setOpen,
  }
  const limit = asDate(minimum)
  const min = limit && afterMinimum ? limit.add({ days: 1 }) : limit
  return (
    <DatePicker
      className={overlay ? `${s.field} ${s.searchField}` : s.field}
      value={asDate(value)}
      minValue={min ?? undefined}
      isOpen={isOpen}
      onOpenChange={onOpenChange}
      onChange={(date) => {
        onChange(date?.toString() ?? '')
        if (date && (!min || date.compare(min) >= 0) && (isOpen || !value)) {
          onConfirm?.()
        }
      }}
    >
      <Label className={overlay ? s.searchLabel : undefined}>{label}</Label>
      <Group className={s.dateGroup}>
        <DateInput className={s.segments}>
          {(segment) => <DateSegment segment={segment} className={s.segment} />}
        </DateInput>
        <Button
          className={s.openCalendar}
          data-dropdown-trigger
          aria-label={'Abrir calendario de ' + label.toLowerCase()}
        >
          <Glyph kind="calendar" />
        </Button>
      </Group>
      <Popover className={s.calendarPanel} placement="bottom start" offset={5}>
        <Dialog className={s.dialog}>
          <Calendar firstDayOfWeek="mon">
            <header className={s.calendarHeader}>
              <Button
                slot="previous"
                aria-label="Mes anterior"
                className={s.monthButton}
              >
                <Glyph kind="left" />
              </Button>
              <Heading className={s.month} />
              <Button
                slot="next"
                aria-label="Mes siguiente"
                className={s.monthButton}
              >
                <Glyph kind="right" />
              </Button>
            </header>
            <CalendarGrid className={s.grid} weekdayStyle="short">
              <CalendarGridHeader>
                {(day) => (
                  <CalendarHeaderCell className={s.weekday}>
                    {day}
                  </CalendarHeaderCell>
                )}
              </CalendarGridHeader>
              <CalendarGridBody>
                {(date) => <CalendarCell date={date} className={s.day} />}
              </CalendarGridBody>
            </CalendarGrid>
          </Calendar>
          {value && (
            <Button
              className={s.clear}
              onPress={() => {
                onChange('')
                onOpenChange(false)
              }}
            >
              Borrar fecha
            </Button>
          )}
        </Dialog>
      </Popover>
    </DatePicker>
  )
}

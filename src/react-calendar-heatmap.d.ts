declare module 'react-calendar-heatmap' {
  import * as React from 'react'

  export type CalendarHeatmapValue = {
    date: string | number | Date
    [key: string]: unknown
  }

  export type TooltipData =
    | Record<string, string>
    | ((value: CalendarHeatmapValue | null) => Record<string, string>)

  export interface CalendarHeatmapProps<Value extends CalendarHeatmapValue = CalendarHeatmapValue> {
    classForValue?: (value: Value | null) => string
    endDate?: string | number | Date
    gutterSize?: number
    horizontal?: boolean
    monthLabels?: string[]
    onClick?: (value: Value | null) => void
    onMouseLeave?: (event: React.MouseEvent<SVGRectElement>, value: Value | null) => void
    onMouseOver?: (event: React.MouseEvent<SVGRectElement>, value: Value | null) => void
    showMonthLabels?: boolean
    showOutOfRangeDays?: boolean
    showWeekdayLabels?: boolean
    startDate?: string | number | Date
    titleForValue?: (value: Value | null) => string
    tooltipDataAttrs?: TooltipData
    transformDayElement?: (
      element: React.ReactElement,
      value: Value | null,
      index: number,
    ) => React.ReactElement
    values: Value[]
    weekdayLabels?: string[]
  }

  export default class CalendarHeatmap<
    Value extends CalendarHeatmapValue = CalendarHeatmapValue,
  > extends React.Component<CalendarHeatmapProps<Value>> {}
}

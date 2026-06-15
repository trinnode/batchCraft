export interface FieldConfig {
  id: string
  fieldType: "text" | "image" | "badge"
  label: string
  columnKey: string | null
  x: number
  y: number
  width: number
  height: number
  fontFamily: string
  fontSize: number
  fontColor: string
  fontWeight: string
  textAlign: "left" | "center" | "right"
  autoFontSize: boolean
  minFontSize: number
  lineHeight: number
  rotation: number
  isRounded: boolean
  orderIndex: number
}

export interface TemplateData {
  id: string
  name: string
  description: string | null
  baseImageUrl: string
  canvasWidth: number
  canvasHeight: number
  statusBadgeText: string
  statusBadgeEnabled: boolean
  fields: FieldConfig[]
}

export interface SpreadsheetRow {
  [column: string]: string
}

export interface ColumnMapping {
  [fieldId: string]: string // fieldId -> column header name
}

export interface BatchProgress {
  batchId: string
  status: string
  totalCount: number
  completedCount: number
  failedCount: number
}

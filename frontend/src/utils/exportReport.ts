import html2canvas from 'html2canvas'
import jsPDF from 'jspdf'
import autoTable from 'jspdf-autotable'
import JSZip from 'jszip'
import type { CalculationResult } from '../types'

export type ExportPayload = {
  userName?: string
  dob: string
  result: CalculationResult
  chartElement?: HTMLElement | null
}

function formatValue(value: number): string {
  return value.toFixed(3)
}

function downloadBlob(content: BlobPart, filename: string, type: string): void {
  const blob = new Blob([content], { type })
  const url = URL.createObjectURL(blob)
  const link = document.createElement('a')
  link.href = url
  link.download = filename
  link.click()
  URL.revokeObjectURL(url)
}

function escapeCsvCell(value: string): string {
  if (/[",\n]/.test(value)) {
    return `"${value.replace(/"/g, '""')}"`
  }
  return value
}

function buildCsvRows({ userName, dob, result }: ExportPayload): string[][] {
  return [
    ['Parental Legacy & Life Factors Report'],
    ['Name', userName ?? ''],
    ['Date of Birth', dob],
    ['Dominant Parent', result.dominantParent],
    ['Day of Month', String(result.dayOfMonth)],
    [],
    ['Factor', 'Mother', 'Father', 'Total'],
    ...result.factors.map((factor) => [
      factor.name,
      formatValue(factor.mother),
      formatValue(factor.father),
      formatValue(factor.total),
    ]),
    [],
    [
      'Totals',
      formatValue(result.motherTotal),
      formatValue(result.fatherTotal),
      formatValue(result.grandTotal),
    ],
  ]
}

async function captureChartImage(
  chartElement?: HTMLElement | null,
): Promise<string | null> {
  if (!chartElement) return null

  const canvas = await html2canvas(chartElement, {
    backgroundColor: '#ffffff',
    scale: 2,
    useCORS: true,
  })

  return canvas.toDataURL('image/png')
}

export async function downloadCsvReport(payload: ExportPayload): Promise<void> {
  const csv = buildCsvRows(payload)
    .map((row) => row.map(escapeCsvCell).join(','))
    .join('\n')

  const chartImage = await captureChartImage(payload.chartElement)

  if (!chartImage) {
    downloadBlob(
      csv,
      `life-factors-${payload.dob}.csv`,
      'text/csv;charset=utf-8;',
    )
    return
  }

  const zip = new JSZip()
  zip.file(`life-factors-${payload.dob}.csv`, csv)
  zip.file(`life-factors-${payload.dob}-chart.png`, chartImage.split(',')[1]!, {
    base64: true,
  })

  const zipBlob = await zip.generateAsync({ type: 'blob' })
  downloadBlob(zipBlob, `life-factors-${payload.dob}.zip`, 'application/zip')
}

export async function downloadPdfReport(payload: ExportPayload): Promise<void> {
  const { userName, dob, result } = payload
  const doc = new jsPDF()

  doc.setFont('helvetica', 'bold')
  doc.setFontSize(18)
  doc.setTextColor(21, 50, 41)
  doc.text('Parental Legacy & Life Factors Report', 14, 18)

  doc.setFont('helvetica', 'normal')
  doc.setFontSize(11)
  doc.setTextColor(47, 74, 66)
  doc.text(`Name: ${userName ?? 'N/A'}`, 14, 28)
  doc.text(`Date of Birth: ${dob}`, 14, 35)
  doc.text(`Dominant Parent: ${result.dominantParent}`, 14, 42)
  doc.text(`Day of Month: ${result.dayOfMonth}`, 14, 49)

  autoTable(doc, {
    startY: 58,
    head: [['Factor', 'Mother', 'Father', 'Total']],
    body: [
      ...result.factors.map((factor) => [
        factor.name,
        formatValue(factor.mother),
        formatValue(factor.father),
        formatValue(factor.total),
      ]),
      [
        'Totals',
        formatValue(result.motherTotal),
        formatValue(result.fatherTotal),
        formatValue(result.grandTotal),
      ],
    ],
    styles: { fontSize: 10, textColor: [47, 74, 66] },
    headStyles: { fillColor: [15, 118, 110], textColor: 255 },
    alternateRowStyles: { fillColor: [232, 239, 235] },
  })

  const chartImage = await captureChartImage(payload.chartElement)

  if (chartImage) {
    const tableEnd =
      (doc as jsPDF & { lastAutoTable?: { finalY: number } }).lastAutoTable
        ?.finalY ?? 120
    let chartY = tableEnd + 14

    const imgWidth = 180
    const image = new Image()
    image.src = chartImage

    await new Promise<void>((resolve) => {
      image.onload = () => resolve()
      image.onerror = () => resolve()
    })

    const imgHeight = (image.height * imgWidth) / image.width

    if (chartY + imgHeight > 270) {
      doc.addPage()
      chartY = 20
    }

    doc.setFont('helvetica', 'bold')
    doc.setFontSize(13)
    doc.setTextColor(21, 50, 41)
    doc.text('Mother vs Father Comparison Chart', 14, chartY)
    doc.addImage(chartImage, 'PNG', 14, chartY + 6, imgWidth, imgHeight)
  }

  doc.save(`life-factors-${dob}.pdf`)
}

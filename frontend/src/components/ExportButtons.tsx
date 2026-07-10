import { useState, type RefObject } from 'react'
import type { CalculationResult } from '../types'
import { downloadCsvReport, downloadPdfReport } from '../utils/exportReport'

type ExportButtonsProps = {
  dob: string
  result: CalculationResult
  userName?: string
  chartRef: RefObject<HTMLDivElement | null>
}

export function ExportButtons({
  dob,
  result,
  userName,
  chartRef,
}: ExportButtonsProps) {
  const [isExportingPdf, setIsExportingPdf] = useState(false)
  const [isExportingCsv, setIsExportingCsv] = useState(false)

  const payload = {
    dob,
    result,
    userName,
    chartElement: chartRef.current,
  }

  const handlePdfDownload = async () => {
    setIsExportingPdf(true)
    try {
      await downloadPdfReport({
        ...payload,
        chartElement: chartRef.current,
      })
    } finally {
      setIsExportingPdf(false)
    }
  }

  const handleCsvDownload = async () => {
    setIsExportingCsv(true)
    try {
      await downloadCsvReport({
        ...payload,
        chartElement: chartRef.current,
      })
    } finally {
      setIsExportingCsv(false)
    }
  }

  return (
    <section className="export-card">
      <div>
        <h2>Download Report</h2>
        <p className="hint">
          PDF includes the comparison chart. CSV download is a ZIP with data
          and chart image.
        </p>
      </div>

      <div className="export-actions">
        <button
          type="button"
          className="export-button pdf"
          onClick={handlePdfDownload}
          disabled={isExportingPdf || isExportingCsv}
        >
          {isExportingPdf ? 'Preparing PDF...' : 'Download PDF'}
        </button>
        <button
          type="button"
          className="export-button csv"
          onClick={handleCsvDownload}
          disabled={isExportingPdf || isExportingCsv}
        >
          {isExportingCsv ? 'Preparing CSV...' : 'Download CSV + Chart'}
        </button>
      </div>
    </section>
  )
}

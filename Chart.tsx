import { useEffect, useRef } from 'react'
import * as echarts from 'echarts'
import type { EChartsOption, EChartsType } from 'echarts'

export function Chart({ option, className = '' }: { option: EChartsOption; className?: string }) {
  const ref = useRef<HTMLDivElement>(null)
  const chart = useRef<EChartsType | null>(null)
  useEffect(() => {
    if (!ref.current) return
    chart.current = echarts.init(ref.current)
    const resize = () => chart.current?.resize()
    const observer = new ResizeObserver(resize)
    observer.observe(ref.current)
    window.addEventListener('resize', resize)
    return () => { observer.disconnect(); window.removeEventListener('resize', resize); chart.current?.dispose(); chart.current = null }
  }, [])
  useEffect(() => { chart.current?.setOption(option, true) }, [option])
  return <div ref={ref} className={`chart ${className}`} />
}

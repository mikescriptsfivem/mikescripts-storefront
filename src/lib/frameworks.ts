/** Server frameworks a buyer can pick; each product lists the ones it runs on (`worksOn` in products.ts). */
export type Framework = 'esx' | 'qbcore' | 'qbox' | 'standalone'
export const FRAMEWORKS: { id: Framework; label: string }[] = [
  { id: 'esx', label: 'ESX' },
  { id: 'qbcore', label: 'QBCore' },
  { id: 'qbox', label: 'Qbox' },
  { id: 'standalone', label: 'No framework' },
]
/** Products that run on any server. */
export const EVERYTHING: Framework[] = FRAMEWORKS.map((item) => item.id)
/** Products that need ESX, QBCore or Qbox. */
export const FRAMEWORK_ONLY: Framework[] = ['esx', 'qbcore', 'qbox']
export function frameworkLabel(id: Framework): string {
  return FRAMEWORKS.find((item) => item.id === id)?.label ?? id
}
/** ["esx", "qbox"] → "ESX or Qbox" */
export function listFrameworks(ids: Framework[]): string {
  const labels = ids.map(frameworkLabel)
  return labels.length < 2 ? (labels[0] ?? '') : `${labels.slice(0, -1).join(', ')} or ${labels[labels.length - 1]}`
}

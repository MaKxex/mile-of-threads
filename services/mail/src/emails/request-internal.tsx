import { formLabels, internalCopy, languageNames } from '../copy'
import { DataTable, EmailHeading, EmailLayout, type DataTableRow } from '../email-kit'
import { sampleRequest } from '../sample'
import type { RequestData } from '../schema'

export interface RequestInternalEmailProps {
  data?: RequestData
  logoUrl?: string
}

/**
 * Notification for the studio team.
 * Interface copy is Russian; the answers submitted by the user
 * (and their notes) stay in the user's language.
 */
export function RequestInternalEmail(props: RequestInternalEmailProps = {}) {
  const data = props.data ?? sampleRequest
  const copy = internalCopy
  const labels = formLabels[data.locale]
  const language = `${languageNames[data.locale]} (${data.locale})`

  const items = data.items
    .map(({ item, quantity, spots, patchSize }) => {
      const base = `${labels.items[item]} — ${quantity} ${labels.quantityUnit}`
      if (item === 'patches') {
        return `${base} (${patchSize ? labels.patchSizes[patchSize] : copy.none})`
      }
      const placement = spots.map((spot) => labels.spots[spot]).join(', ')
      return `${base} (${placement || copy.none})`
    })
    .join('\n')
  const totalQuantity = data.items.reduce((sum, { quantity }) => sum + quantity, 0)

  const rows: DataTableRow[] = [
    { label: copy.labels.language, value: language },
    { label: copy.labels.channel, value: labels.channels[data.channel] },
    { label: copy.labels.contact, value: data.contact },
    { label: copy.labels.owner, value: labels.owner[data.owner] },
    { label: copy.labels.items, value: items },
    { label: copy.labels.quantity, value: `${totalQuantity} ${labels.quantityUnit}` },
    { label: copy.labels.urgent, value: data.urgent ? `${labels.yes} · ${labels.urgent}` : labels.no },
    { label: copy.labels.notes, value: data.notes || copy.none },
  ]

  return (
    <EmailLayout lang={copy.lang} preview={copy.preview} logoUrl={props.logoUrl}>
      <EmailHeading>{copy.heading}</EmailHeading>
      <DataTable rows={rows} />
    </EmailLayout>
  )
}

export default RequestInternalEmail

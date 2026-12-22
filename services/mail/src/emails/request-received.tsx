import { clientCopy } from '../copy'
import { EmailHeading, EmailLayout, EmailParagraph } from '../email-kit'
import { sampleRequest } from '../sample'
import type { RequestData } from '../schema'

export interface RequestReceivedEmailProps {
  data?: RequestData
  logoUrl?: string
}

/** Short confirmation for the client, in the language of the website they used. */
export function RequestReceivedEmail(props: RequestReceivedEmailProps = {}) {
  const data = props.data ?? sampleRequest
  const copy = clientCopy[data.locale]

  return (
    <EmailLayout lang={copy.lang} preview={copy.preview} footer={copy.footer} logoUrl={props.logoUrl}>
      <EmailHeading>{copy.heading}</EmailHeading>
      <EmailParagraph>{copy.body}</EmailParagraph>
    </EmailLayout>
  )
}

export default RequestReceivedEmail

import type { ReactNode } from 'react'
import { Body, Container, Head, Heading, Html, Img, Preview, Section, Text } from 'react-email'
import { LOGO_DATA_URI, LOGO_HEIGHT, LOGO_WIDTH } from './logo'

/** Brand tokens from the website, used sparingly. */
export const palette = {
  canvas: '#ffffff',
  ink: '#111111',
  body: '#333333',
  muted: '#666666',
  subtle: '#888888',
  border: '#e7e2e6',
  divider: '#efebee',
}

export const FONT = "'Arimo', -apple-system, BlinkMacSystemFont, 'Segoe UI', Helvetica, Arial, sans-serif"

export function EmailLayout(props: {
  lang: string
  preview: string
  footer?: string
  logoUrl?: string
  children: ReactNode
}) {
  return (
    <Html lang={props.lang}>
      <Head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Arimo:wght@400;500;600;700&display=swap"
          rel="stylesheet"
        />
      </Head>
      <Preview>{props.preview}</Preview>
      <Body
        style={{
          margin: 0,
          padding: '32px 16px',
          backgroundColor: palette.canvas,
          fontFamily: FONT,
          color: palette.ink,
        }}
      >
        <Container style={{ maxWidth: '560px', margin: '0 auto' }}>
          <Section style={{ padding: '0 0 72px', textAlign: 'center' }}>
            <Img
              src={props.logoUrl ?? LOGO_DATA_URI}
              width={LOGO_WIDTH}
              height={LOGO_HEIGHT}
              alt="mile of Threads"
              style={{
                display: 'block',
                margin: '0 auto',
                border: 0,
                outline: 'none',
                textDecoration: 'none',
              }}
            />
          </Section>

          {props.children}

          {props.footer ? (
            <Section
              style={{
                marginTop: '32px',
                paddingTop: '16px',
                borderTop: `1px solid ${palette.divider}`,
                textAlign: 'center',
              }}
            >
              <Text
                style={{
                  margin: 0,
                  fontFamily: FONT,
                  fontSize: '12px',
                  lineHeight: '18px',
                  color: palette.subtle,
                }}
              >
                {props.footer}
              </Text>
            </Section>
          ) : null}
        </Container>
      </Body>
    </Html>
  )
}

export function EmailHeading(props: { children: ReactNode }) {
  return (
    <Heading
      as="h1"
      style={{
        margin: 0,
        fontFamily: FONT,
        fontSize: '26px',
        lineHeight: '33px',
        fontWeight: 700,
        letterSpacing: '-0.6px',
        color: palette.ink,
        textAlign: 'center',
      }}
    >
      {props.children}
    </Heading>
  )
}

export function EmailParagraph(props: { children: ReactNode; muted?: boolean }) {
  return (
    <Text
      style={{
        margin: '12px 0 0',
        fontFamily: FONT,
        fontSize: '15px',
        lineHeight: '24px',
        color: props.muted ? palette.muted : palette.body,
        textAlign: 'center',
      }}
    >
      {props.children}
    </Text>
  )
}

export function SectionLabel(props: { children: ReactNode }) {
  return (
    <Text
      style={{
        margin: '26px 0 4px',
        fontFamily: FONT,
        fontSize: '11px',
        lineHeight: '16px',
        fontWeight: 700,
        letterSpacing: '1px',
        textTransform: 'uppercase',
        color: palette.muted,
        textAlign: 'center',
      }}
    >
      {props.children}
    </Text>
  )
}

export interface DataTableRow {
  label: string
  value: ReactNode
}

export function DataTable(props: { rows: DataTableRow[] }) {
  return (
    <table
      cellPadding={0}
      cellSpacing={0}
      role="presentation"
      style={{
        width: '100%',
        marginTop: '24px',
        borderCollapse: 'collapse',
        border: `1px solid ${palette.border}`,
      }}
    >
      <tbody>
        {props.rows.map((row, index) => {
          const last = index === props.rows.length - 1
          const bottom = last ? 'none' : `1px solid ${palette.divider}`
          return (
            <tr key={row.label}>
              <td
                style={{
                  width: '42%',
                  padding: '10px 12px',
                  borderRight: `1px solid ${palette.divider}`,
                  borderBottom: bottom,
                  backgroundColor: '#faf9fa',
                  verticalAlign: 'top',
                  textAlign: 'left',
                }}
              >
                <div
                  style={{
                    fontFamily: FONT,
                    fontSize: '12px',
                    lineHeight: '18px',
                    color: palette.muted,
                  }}
                >
                  {row.label}
                </div>
              </td>
              <td
                style={{
                  padding: '10px 12px',
                  borderBottom: bottom,
                  verticalAlign: 'top',
                  textAlign: 'left',
                }}
              >
                <div
                  style={{
                    fontFamily: FONT,
                    fontSize: '14px',
                    lineHeight: '20px',
                    fontWeight: 600,
                    color: palette.ink,
                    whiteSpace: 'pre-wrap',
                    wordBreak: 'break-word',
                  }}
                >
                  {row.value}
                </div>
              </td>
            </tr>
          )
        })}
      </tbody>
    </table>
  )
}

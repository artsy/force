import { Meta } from "react-head"
import type { Graph, Thing, WithContext } from "schema-dts"

type SchemaData = WithContext<Thing> | Graph

interface StructuredDataProps {
  schemaData: SchemaData
}

export const StructuredData = ({ schemaData }: StructuredDataProps) => {
  // Escape "<" so field values cannot close the script element
  const schemaContent = JSON.stringify(schemaData, null, 2).replace(
    /</g,
    "\\u003c",
  )
  const dangerousHtml = { __html: schemaContent }

  return (
    <Meta
      dangerouslySetInnerHTML={dangerousHtml}
      tag="script"
      type="application/ld+json"
    />
  )
}

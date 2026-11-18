// Renders a JSON-LD structured-data script. Server component — safe to embed
// anywhere in the tree. `data` may be a single schema object or an array.
// `<` is escaped so API-supplied text (business names, reviews) can never close the
// script tag early.
const JsonLd = ({
  data,
}: {
  data: Record<string, unknown> | Record<string, unknown>[];
}) => (
  <script
    type="application/ld+json"
    dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }}
  />
);

export default JsonLd;

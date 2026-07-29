// Renders a JSON-LD structured-data script. Server component — safe to embed
// anywhere in the tree. `data` may be a single schema object or an array.
const JsonLd = ({
  data,
}: {
  data: Record<string, unknown> | Record<string, unknown>[];
}) => (
  <script
    type="application/ld+json"
    // JSON.stringify output is safe here (no user-controlled </script> injection
    // since we serialise plain data objects).
    dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
  />
);

export default JsonLd;

/** Two-column schedule in the style of a drawing-sheet table: item on the left, detail on the right. */
export function Schedule({
  caption,
  head,
  rows,
}: {
  caption: string;
  head: [string, string];
  rows: { item: string; deliverable: string }[];
}) {
  return (
    <table className="border-ink w-full border-collapse border-t-2 text-left">
      <caption className="sr-only">{caption}</caption>
      <thead>
        <tr className="label border-line-strong text-ink-muted border-b">
          <th scope="col" className="w-[36%] py-2.5 pr-4 font-medium">
            {head[0]}
          </th>
          <th scope="col" className="py-2.5 font-medium">
            {head[1]}
          </th>
        </tr>
      </thead>
      <tbody>
        {rows.map((row) => (
          <tr key={row.item} className="border-line border-b align-top">
            <th scope="row" className="py-3.5 pr-4 font-semibold">
              {row.item}
            </th>
            <td className="text-ink-muted py-3.5">{row.deliverable}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}

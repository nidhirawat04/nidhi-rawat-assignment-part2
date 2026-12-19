
export default function TableRow({
  cells,
  className = "",
}) {
  return (
    <tr className={`job-row ${className}`}>
      {cells.map((cell, index) => (
        <td
          key={cell.key || index}
          data-label={cell.label}
        >
          {cell.content}
        </td>
      ))}
    </tr>
  );
}

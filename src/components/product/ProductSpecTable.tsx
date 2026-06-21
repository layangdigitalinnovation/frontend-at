interface ProductSpecTableProps {
  spesifikasi: Record<string, string>;
}

export function ProductSpecTable({ spesifikasi }: ProductSpecTableProps) {
  if (!spesifikasi || Object.keys(spesifikasi).length === 0) return null;

  // Format key from camelCase to Title Case
  const formatKey = (key: string) => {
    const result = key.replace(/([A-Z])/g, " $1");
    return result.charAt(0).toUpperCase() + result.slice(1);
  };

  return (
    <div className="overflow-hidden rounded-xl border border-border bg-white">
      <table className="w-full text-sm text-left">
        <tbody className="divide-y divide-border">
          {Object.entries(spesifikasi).map(([key, value], index) => (
            <tr key={key} className={index % 2 === 0 ? "bg-white" : "bg-gray-50"}>
              <th className="py-4 px-6 font-medium text-text-primary w-1/3 md:w-1/4 border-r border-border">
                {formatKey(key)}
              </th>
              <td className="py-4 px-6 text-text-secondary font-mono text-[13px]">
                {value}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

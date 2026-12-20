import React from 'react';

interface BreakdownTableProps {
  id?: string;
  headers: string[];
  rows: (string | number)[][];
  maxRows?: number;
}

export const BreakdownTable: React.FC<BreakdownTableProps> = ({
  id,
  headers,
  rows,
  maxRows = 15,
}) => {
  const [showAll, setShowAll] = React.useState(false);
  const displayRows = showAll ? rows : rows.slice(0, maxRows);

  return (
    <div id={id} className="w-full overflow-hidden rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900">
      <div className="overflow-x-auto">
        <table className="w-full text-left text-xs">
          <thead className="bg-slate-50 dark:bg-slate-800/60 text-slate-700 dark:text-slate-300 uppercase font-bold tracking-wider border-b border-slate-200 dark:border-slate-800">
            <tr>
              {headers.map((h, i) => (
                <th key={i} className="px-4 py-3">
                  {h}
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100 dark:divide-slate-800 font-medium text-slate-700 dark:text-slate-300">
            {displayRows.map((row, rIdx) => (
              <tr key={rIdx} className="hover:bg-slate-50/50 dark:hover:bg-slate-800/30">
                {row.map((cell, cIdx) => (
                  <td key={cIdx} className="px-4 py-2.5 whitespace-nowrap">
                    {typeof cell === 'number' ? cell.toLocaleString() : cell}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      {rows.length > maxRows && (
        <div className="p-2 text-center bg-slate-50 dark:bg-slate-800/30 border-t border-slate-200 dark:border-slate-800">
          <button
            type="button"
            onClick={() => setShowAll(!showAll)}
            className="text-xs font-semibold text-indigo-600 dark:text-indigo-400 hover:underline"
          >
            {showAll ? 'Show Fewer Rows' : `View All (${rows.length}) Rows`}
          </button>
        </div>
      )}
    </div>
  );
};

import React from 'react';
import { Copy, Share2, Printer, Bookmark, BookmarkCheck } from 'lucide-react';
import { useToast } from '../ui/ToastContext';
import { FavoritesService } from '../../services/favoritesService';

interface ActionButtonsProps {
  calculatorId: string;
  calculatorTitle: string;
  resultSummaryText: string;
}

export const ActionButtons: React.FC<ActionButtonsProps> = ({
  calculatorId,
  calculatorTitle,
  resultSummaryText,
}) => {
  const { showToast } = useToast();
  const [isFav, setIsFav] = React.useState(() => FavoritesService.isFavorite(calculatorId));

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(`${calculatorTitle} - Result:\n${resultSummaryText}\n\nCalculated on DigiQuant`);
      showToast('Result copied to clipboard!');
    } catch {
      showToast('Copied to clipboard');
    }
  };

  const handleShare = async () => {
    if (navigator.share) {
      try {
        await navigator.share({
          title: `${calculatorTitle} — DigiQuant`,
          text: resultSummaryText,
          url: window.location.href,
        });
      } catch {
        // Ignored
      }
    } else {
      handleCopy();
    }
  };

  const handlePrint = () => {
    window.print();
  };

  const handleToggleFav = () => {
    const updated = FavoritesService.toggleFavorite(calculatorId);
    setIsFav(updated);
    showToast(updated ? 'Added to Favorites!' : 'Removed from Favorites');
  };

  return (
    <div id="calculator-action-buttons" className="flex flex-wrap items-center gap-2 no-print">
      <button
        id="btn-copy-result"
        onClick={handleCopy}
        type="button"
        className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold rounded-lg bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-200 transition-colors"
        title="Copy result text"
      >
        <Copy className="w-3.5 h-3.5" />
        <span>Copy</span>
      </button>

      <button
        id="btn-share-result"
        onClick={handleShare}
        type="button"
        className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold rounded-lg bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-200 transition-colors"
        title="Share result"
      >
        <Share2 className="w-3.5 h-3.5" />
        <span>Share</span>
      </button>

      <button
        id="btn-print-result"
        onClick={handlePrint}
        type="button"
        className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold rounded-lg bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-200 transition-colors"
        title="Print full page"
      >
        <Printer className="w-3.5 h-3.5" />
        <span>Print</span>
      </button>

      <button
        id="btn-fav-toggle"
        onClick={handleToggleFav}
        type="button"
        className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold rounded-lg transition-colors ${
          isFav
            ? 'bg-amber-100 dark:bg-amber-950/40 text-amber-800 dark:text-amber-300'
            : 'bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-200'
        }`}
        title={isFav ? 'Remove Favorite' : 'Save to Favorites'}
      >
        {isFav ? <BookmarkCheck className="w-3.5 h-3.5 text-amber-600 dark:text-amber-400" /> : <Bookmark className="w-3.5 h-3.5" />}
        <span>{isFav ? 'Saved' : 'Favorite'}</span>
      </button>
    </div>
  );
};

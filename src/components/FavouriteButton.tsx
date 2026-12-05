import { useI18n } from '../i18n';
import { useFavourites } from '../lib/storage';

export function FavouriteButton({ id, inline = false }: { id: string; inline?: boolean }) {
  const { isFav, toggle } = useFavourites();
  const { t } = useI18n();
  const on = isFav(id);
  const label = on ? t('fav.remove') : t('fav.add');
  return (
    <button
      type="button"
      className={`fav-btn${inline ? ' inline' : ''}`}
      aria-pressed={on}
      aria-label={label}
      title={label}
      onClick={(e) => {
        e.preventDefault();
        e.stopPropagation();
        toggle(id);
      }}
    >
      <span aria-hidden>{on ? '❤️' : '🤍'}</span>
      {inline && <span>{label}</span>}
    </button>
  );
}

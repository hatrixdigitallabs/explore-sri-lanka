import { Link } from 'react-router-dom';
import { useI18n } from '../i18n';

export default function NotFound({ message }: { message?: string }) {
  const { t } = useI18n();
  return (
    <div className="container empty" style={{ padding: '96px 20px' }}>
      <div className="big">🧭</div>
      <h1>{t('common.notFound')}</h1>
      {message && <p>{message}</p>}
      <Link to="/" className="btn">
        {t('common.goHome')}
      </Link>
    </div>
  );
}

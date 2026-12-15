import { useCallback, useEffect, useRef, useState } from 'react';

export type CatalogStatus = 'loading' | 'error' | 'ready';

const RECOVERABLE_ERROR = 'No pudimos cargar esta pantalla. Revisa tu conexión e inténtalo de nuevo.';

export function useLocalCatalog<T>(loader: () => Promise<T>) {
  const [status, setStatus] = useState<CatalogStatus>('loading');
  const [data, setData] = useState<T | null>(null);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const requestId = useRef(0);

  const reload = useCallback(() => {
    const current = requestId.current + 1;
    requestId.current = current;
    setStatus('loading');
    setErrorMessage(null);
    loader()
      .then((value) => {
        if (requestId.current !== current) return;
        setData(value);
        setStatus('ready');
      })
      .catch(() => {
        if (requestId.current !== current) return;
        setData(null);
        setErrorMessage(RECOVERABLE_ERROR);
        setStatus('error');
      });
  }, [loader]);

  useEffect(() => {
    reload();
  }, [reload]);

  return { status, data, errorMessage, reload };
}

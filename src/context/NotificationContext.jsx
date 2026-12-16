import { createContext, useCallback, useContext, useState } from 'react';
import { CheckCircle2, AlertTriangle, Info, X } from 'lucide-react';

const NotificationContext = createContext(null);

export function NotificationProvider({ children }) {
  const [toasts, setToasts] = useState([]);

  const dismiss = useCallback((id) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  }, []);

  const notify = useCallback(
    (message, type = 'info') => {
      const id = `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;
      setToasts((prev) => [...prev, { id, message, type }]);
      setTimeout(() => dismiss(id), 4500);
    },
    [dismiss]
  );

  const toneStyle = {
    success: 'border-sage bg-ivory-card text-charcoal',
    error: 'border-burgundy bg-ivory-card text-burgundy',
    info: 'border-champagne bg-ivory-card text-charcoal',
  };

  return (
    <NotificationContext.Provider value={{ notify }}>
      {children}
      <div className="fixed bottom-5 right-5 z-50 flex flex-col gap-2 max-w-sm w-full pointer-events-none px-4 sm:px-0">
        {toasts.map((t) => (
          <div
            key={t.id}
            className={`pointer-events-auto flex items-start gap-3 border-l-4 border border-hairline px-4 py-3 shadow-lg ${toneStyle[t.type] || toneStyle.info}`}
          >
            {t.type === 'success' && <CheckCircle2 className="w-4 h-4 text-sage mt-0.5 shrink-0" />}
            {t.type === 'error' && <AlertTriangle className="w-4 h-4 text-burgundy mt-0.5 shrink-0" />}
            {t.type === 'info' && <Info className="w-4 h-4 text-champagne mt-0.5 shrink-0" />}
            <p className="text-sm leading-snug flex-1">{t.message}</p>
            <button onClick={() => dismiss(t.id)} className="text-taupe hover:text-charcoal">
              <X className="w-4 h-4" />
            </button>
          </div>
        ))}
      </div>
    </NotificationContext.Provider>
  );
}

export function useNotification() {
  const ctx = useContext(NotificationContext);
  if (!ctx) {
    throw new Error('useNotification must be used inside NotificationProvider');
  }
  return ctx;
}

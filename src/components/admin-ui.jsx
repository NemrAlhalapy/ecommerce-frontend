import { useEffect } from 'react';
import { X, AlertTriangle, Inbox } from 'lucide-react';
import { Button } from '../components/ui';

export function PageHeader({ title, subtitle, action }) {
  return (
    <div className="flex items-start justify-between px-8 lg:px-12 py-8 border-b border-stone">
      <div>
        <h1 className="font-display text-3xl italic">{title}</h1>
        {subtitle && <p className="text-mist text-sm mt-1">{subtitle}</p>}
      </div>
      {action}
    </div>
  );
}

export function DataTable({ columns, rows, renderActions, emptyMessage = 'لا توجد بيانات' }) {
  if (rows.length === 0) {
    return (
      <div className="flex flex-col items-center gap-3 py-16">
        <Inbox size={22} strokeWidth={1.5} className="text-stone-dark" />
        <p className="text-mist text-sm text-center">{emptyMessage}</p>
      </div>
    );
  }

  return (
    <div className="overflow-x-auto">
      <table className="w-full text-sm">
        <thead>
          <tr className="border-b border-stone">
            {columns.map((col) => (
              <th key={col.key} className="eyebrow text-mist text-right px-4 py-3 font-normal">
                {col.label}
              </th>
            ))}
            {renderActions && <th className="px-4 py-3" />}
          </tr>
        </thead>
        <tbody className="divide-y divide-stone">
          {rows.map((row) => (
            <tr key={row.id} className="hover:bg-stone/40 transition-colors">
              {columns.map((col) => (
                <td key={col.key} className="px-4 py-4 align-middle">
                  {col.render ? col.render(row) : row[col.key]}
                </td>
              ))}
              {renderActions && (
                <td className="px-4 py-4 text-left whitespace-nowrap">{renderActions(row)}</td>
              )}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export function Modal({ title, onClose, children, maxWidth = 'max-w-lg' }) {
  useEffect(() => {
    const handleEsc = (e) => e.key === 'Escape' && onClose();
    window.addEventListener('keydown', handleEsc);
    return () => window.removeEventListener('keydown', handleEsc);
  }, [onClose]);

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-ink/40" onClick={onClose} />
      <div className={`relative bg-paper border border-stone w-full ${maxWidth} max-h-[90vh] overflow-y-auto`}>
        <div className="flex items-center justify-between px-6 py-5 border-b border-stone sticky top-0 bg-paper">
          <h2 className="font-display text-xl italic">{title}</h2>
          <button onClick={onClose} className="text-mist hover:text-ink transition-colors duration-300" aria-label="إغلاق">
            <X size={20} strokeWidth={1.6} />
          </button>
        </div>
        <div className="p-6">{children}</div>
      </div>
    </div>
  );
}

export function ConfirmDialog({ title, message, onConfirm, onCancel, isDangerous = true }) {
  return (
    <Modal title={title} onClose={onCancel} maxWidth="max-w-sm">
      <div className="flex items-start gap-3 mb-6">
        {isDangerous && (
          <div className="w-8 h-8 rounded-full bg-error/10 flex items-center justify-center flex-shrink-0">
            <AlertTriangle size={15} strokeWidth={1.75} className="text-error" />
          </div>
        )}
        <p className="text-sm text-mist pt-1">{message}</p>
      </div>
      <div className="flex gap-3 justify-end">
        <Button variant="ghost" onClick={onCancel}>
          إلغاء
        </Button>
        <Button variant={isDangerous ? 'danger' : 'primary'} onClick={onConfirm}>
          تأكيد
        </Button>
      </div>
    </Modal>
  );
}

export function StatCard({ label, value, icon: Icon }) {
  return (
    <div className="border border-stone p-6 group hover:border-ink transition-colors duration-300">
      <div className="flex items-center justify-between mb-3">
        <p className="eyebrow text-mist">{label}</p>
        {Icon && (
          <Icon
            size={16}
            strokeWidth={1.6}
            className="text-stone-dark group-hover:text-clay transition-colors duration-300"
          />
        )}
      </div>
      <p className="font-display text-4xl italic">{value}</p>
    </div>
  );
}

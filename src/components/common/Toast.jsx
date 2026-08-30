import React from 'react';
import { useApp } from '../../context/AppContext';
import { CheckCircle2, AlertTriangle, Info, X, Volume2 } from 'lucide-react';

export function Toast() {
  const { toast, showToast, readAloud } = useApp();

  if (!toast) return null;

  const isAlert = toast.type === 'alert';
  const isInfo = toast.type === 'info';

  return (
    <div className="fixed top-24 sm:top-28 right-4 left-4 sm:left-auto sm:right-6 sm:max-w-md z-50 animate-bounce-short">
      <div className={`p-4 sm:p-5 rounded-3xl shadow-lifted border-2 flex items-start space-x-3.5 transition-all ${
        isAlert 
          ? 'bg-red-50 border-red-400 text-red-950' 
          : isInfo 
            ? 'bg-blue-50 border-blue-400 text-blue-950' 
            : 'bg-emerald-50 border-emerald-400 text-emerald-950'
      }`}>
        <div className="mt-0.5 flex-shrink-0">
          {isAlert ? (
            <AlertTriangle className="w-7 h-7 text-red-600" />
          ) : isInfo ? (
            <Info className="w-7 h-7 text-blue-600" />
          ) : (
            <CheckCircle2 className="w-7 h-7 text-emerald-600" />
          )}
        </div>

        <div className="flex-1">
          <h4 className="text-base sm:text-lg font-extrabold leading-tight">
            {toast.title}
          </h4>
          {toast.subtitle && (
            <p className="text-sm sm:text-base font-medium mt-1 opacity-90">
              {toast.subtitle}
            </p>
          )}
        </div>

        <div className="flex items-center space-x-1">
          <button
            onClick={() => readAloud(`${toast.title}. ${toast.subtitle || ''}`)}
            className="p-2 rounded-xl hover:bg-black/5 text-current transition-colors"
            title="Read announcement aloud"
            aria-label="Read announcement"
          >
            <Volume2 className="w-5 h-5" />
          </button>
        </div>
      </div>
    </div>
  );
}

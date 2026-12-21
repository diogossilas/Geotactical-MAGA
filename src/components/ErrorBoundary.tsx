import React, { Component, ErrorInfo, ReactNode } from 'react';
import { AlertTriangle, RefreshCw, ShieldAlert } from 'lucide-react';

interface ErrorBoundaryProps {
  children: ReactNode;
  fallbackTitle?: string;
  fallbackMessage?: string;
  onReset?: () => void;
}

interface ErrorBoundaryState {
  hasError: boolean;
  error: Error | null;
  errorInfo: ErrorInfo | null;
}

export class ErrorBoundary extends Component<ErrorBoundaryProps, ErrorBoundaryState> {
  public state: ErrorBoundaryState = {
    hasError: false,
    error: null,
    errorInfo: null
  };

  public static getDerivedStateFromError(error: Error): Partial<ErrorBoundaryState> {
    return { hasError: true, error };
  }

  public componentDidCatch(error: Error, errorInfo: ErrorInfo) {
    console.error('Telemetria CIC - Erro capturado por ErrorBoundary:', error, errorInfo);
    this.setState({ errorInfo });
  }

  public handleReset = () => {
    this.setState({ hasError: false, error: null, errorInfo: null });
    this.props.onReset?.();
  };

  public render() {
    if (this.state.hasError) {
      return (
        <div className="flex flex-col items-center justify-center p-6 bg-[#040d1a] border border-rose-900/80 rounded-[3px] text-center shadow-2xl my-3">
          <div className="p-3 rounded-full bg-rose-950/80 border border-rose-600/80 text-rose-400 mb-3 animate-pulse">
            <ShieldAlert size={28} />
          </div>
          <h3 className="font-mono text-sm sm:text-base font-bold text-rose-300 uppercase tracking-wider mb-1">
            {this.props.fallbackTitle || 'Falha de Renderização de Telemetria'}
          </h3>
          <p className="text-xs text-slate-300 max-w-md mb-4 font-mono leading-relaxed">
            {this.props.fallbackMessage || 
              'O subsistema de dados encontrou uma inconsistência temporária. O sistema preveniu o travamento geral da interface.'}
          </p>

          {this.state.error && (
            <div className="w-full max-w-lg mb-4 p-2.5 rounded-[3px] bg-black/70 border border-rose-950 text-left font-mono text-[10px] text-rose-400 overflow-x-auto">
              <span className="text-slate-500 font-bold block mb-1">DIAGNÓSTICO TÁTICO:</span>
              <span className="text-rose-300 font-semibold">{this.state.error.name}: </span>
              {this.state.error.message}
            </div>
          )}

          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={this.handleReset}
              className="flex items-center gap-2 px-4 py-2 rounded-[3px] bg-blue-600 hover:bg-blue-500 text-white font-mono text-xs font-bold transition-all shadow-[0_0_15px_rgba(37,99,235,0.4)]"
            >
              <RefreshCw size={14} />
              <span>Reinicializar Subsistema</span>
            </button>
            <button
              type="button"
              onClick={() => window.location.reload()}
              className="px-4 py-2 rounded-[3px] bg-slate-800 hover:bg-slate-700 text-slate-300 font-mono text-xs transition-all border border-slate-700"
            >
              Recarregar Painel Completo
            </button>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}

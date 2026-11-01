import React, { useEffect, useState } from 'react';
import Cal, { getCalApi } from '@calcom/embed-react';

export const CustomCalendar: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'videollamada' | 'presencial'>('videollamada');

  useEffect(() => {
    (async function () {
      const cal = await getCalApi();
      cal('ui', {
        theme: 'dark',
        styles: {
          branding: { brandColor: '#D4AF37' }
        },
        hideEventTypeDetails: false,
        layout: 'month_view'
      });
    })();
  }, []);

  return (
    <div className="w-full space-y-6 sm:space-y-8 text-white">
      {/* 1. SECTION HEADER */}
      <div className="text-center max-w-3xl mx-auto space-y-2 sm:space-y-3 px-2 sm:px-0">
        <h3 className="font-serif-brand text-xl sm:text-3xl lg:text-4xl font-bold text-silver-metallic tracking-wide">
          Seleccioná tu turno en la agenda oficial
        </h3>

        <p className="text-xs sm:text-base text-[#CBD5E1] font-light max-w-2xl mx-auto leading-relaxed">
          Elegí la modalidad deseada y reservá de manera simple y directa el día y horario que mejor te quede.
        </p>
      </div>

      {/* 2. TABS SELECTOR */}
      <div className="flex flex-col sm:flex-row items-center justify-center gap-2.5 sm:gap-3 max-w-2xl mx-auto px-2 sm:px-0">
        <button
          type="button"
          onClick={() => setActiveTab('videollamada')}
          className={`w-full sm:w-auto flex-1 px-3 sm:px-5 py-3 sm:py-3.5 rounded-xl border-2 transition-all flex items-center justify-center gap-2 sm:gap-2.5 text-xs sm:text-sm font-bold tracking-wide cursor-pointer ${
            activeTab === 'videollamada'
              ? 'bg-gradient-to-r from-[#0B1E3D] via-[#0f274a] to-[#081627] border-amber-400 text-amber-300 shadow-xl shadow-amber-400/10 scale-[1.01]'
              : 'bg-[#081627]/60 border-[#CBD5E1]/25 text-[#CBD5E1] hover:text-white hover:border-[#CBD5E1]/50 hover:bg-[#0B1E3D]/50'
          }`}
          aria-pressed={activeTab === 'videollamada'}
        >
          <i className="fa-brands fa-whatsapp text-base sm:text-lg text-emerald-400" />
          <span>Videollamada por WhatsApp</span>
        </button>

        <button
          type="button"
          onClick={() => setActiveTab('presencial')}
          className={`w-full sm:w-auto flex-1 px-3 sm:px-5 py-3 sm:py-3.5 rounded-xl border-2 transition-all flex items-center justify-center gap-2 sm:gap-2.5 text-xs sm:text-sm font-bold tracking-wide cursor-pointer ${
            activeTab === 'presencial'
              ? 'bg-gradient-to-r from-[#0B1E3D] via-[#0f274a] to-[#081627] border-amber-400 text-amber-300 shadow-xl shadow-amber-400/10 scale-[1.01]'
              : 'bg-[#081627]/60 border-[#CBD5E1]/25 text-[#CBD5E1] hover:text-white hover:border-[#CBD5E1]/50 hover:bg-[#0B1E3D]/50'
          }`}
          aria-pressed={activeTab === 'presencial'}
        >
          <i className="fa-solid fa-building-columns text-sm sm:text-base text-amber-300" />
          <span>Presencial en Estudio (Cofico, Córdoba)</span>
        </button>
      </div>

      {/* 3. CAL.COM EMBED CONTAINER */}
      <div className="w-full rounded-xl sm:rounded-2xl border-0 sm:border-2 border-[#CBD5E1]/40 bg-transparent sm:bg-[#051020]/90 backdrop-blur-none sm:backdrop-blur-xl shadow-none sm:shadow-2xl p-0 sm:p-6 relative overflow-hidden">
        {/* Decorative Grid Lines Glow on desktop */}
        <div className="hidden sm:block absolute -top-32 -left-32 w-80 h-80 bg-[#0B1E3D]/30 rounded-full blur-3xl pointer-events-none" />

        <div className="w-full min-h-[600px] sm:min-h-[620px] rounded-lg sm:rounded-xl overflow-hidden bg-[#051020]/80">
          <Cal
            key={activeTab}
            calLink={activeTab === 'videollamada' ? 'dr-rodriguez-d9zclv/30min' : 'dr-rodriguez-d9zclv/15min'}
            style={{ width: '100%', height: '100%', minHeight: '600px', overflowX: 'hidden' }}
            config={{ layout: 'month_view', theme: 'dark' }}
          />
        </div>
      </div>

      {/* 4. TRUST BADGES ROW */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4 pt-1 sm:pt-2 px-2 sm:px-0">
        <div className="p-3.5 sm:p-4 rounded-xl bg-[#081627]/80 border border-[#CBD5E1]/30 flex items-start gap-3 backdrop-blur-md shadow-sm">
          <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-lg bg-emerald-950 border border-emerald-500/40 text-emerald-400 flex items-center justify-center text-base sm:text-lg shrink-0">
            <i className="fa-solid fa-shield-halved" />
          </div>
          <div>
            <span className="block text-xs font-bold text-white uppercase tracking-wider">Atención Confidencial</span>
            <span className="text-xs text-[#CBD5E1]/90 block mt-0.5 leading-relaxed">
              Resguardo estricto del secreto profesional desde la primera consulta.
            </span>
          </div>
        </div>

        <div className="p-3.5 sm:p-4 rounded-xl bg-[#081627]/80 border border-[#CBD5E1]/30 flex items-start gap-3 backdrop-blur-md shadow-sm">
          <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-lg bg-[#051020] border border-[#CBD5E1]/30 text-[#F1F5F9] flex items-center justify-center text-base sm:text-lg shrink-0">
            <i className="fa-solid fa-location-dot text-red-400" />
          </div>
          <div>
            <span className="block text-xs font-bold text-white uppercase tracking-wider">Sede Córdoba Capital</span>
            <span className="text-xs text-[#CBD5E1]/90 block mt-0.5 leading-relaxed">
              Estudio Jurídico en Cofico, Córdoba o atención remota en todo el país.
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};

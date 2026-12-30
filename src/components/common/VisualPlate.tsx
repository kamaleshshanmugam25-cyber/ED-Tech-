import heroStudio from '../../assets/hero-studio.jpg';
import aboutWorkshop from '../../assets/about-workshop.jpg';
import courseAiMl from '../../assets/course-ai-ml.jpg';

export type VisualVariant =
  | 'photo-ai'
  | 'photo-hero'
  | 'photo-workshop'
  | 'plate-python'
  | 'plate-fullstack'
  | 'plate-data'
  | 'plate-frontend'
  | 'plate-backend'
  | 'plate-code'
  | 'plate-summary'
  | 'plate-ml'
  | 'plate-py'
  | 'plate-web';

interface VisualPlateProps {
  variant: VisualVariant;
  alt?: string;
  className?: string;
  snippet?: string[];
  eager?: boolean;
}

export function VisualPlate({ variant, alt = 'Ed-Tech Academy learning environment', className = '', snippet, eager = false }: VisualPlateProps) {
  if (variant === 'photo-hero') {
    return (
      <img
        src={heroStudio}
        alt={alt}
        loading={eager ? 'eager' : 'lazy'}
        decoding="async"
        className={`h-full w-full object-cover object-center ${className}`}
      />
    );
  }
  if (variant === 'photo-workshop') {
    return (
      <img
        src={aboutWorkshop}
        alt={alt}
        loading={eager ? 'eager' : 'lazy'}
        decoding="async"
        className={`h-full w-full object-cover object-top ${className}`}
      />
    );
  }
  if (variant === 'photo-ai') {
    return (
      <img
        src={courseAiMl}
        alt={alt}
        loading={eager ? 'eager' : 'lazy'}
        decoding="async"
        className={`h-full w-full object-cover object-center ${className}`}
      />
    );
  }

  if (variant === 'plate-data' || variant === 'plate-ml') {
    return (
      <div className={`relative flex h-full w-full flex-col justify-between overflow-hidden bg-[#111317] p-6 text-white ${className}`}>
        <div className="hairline-grid-dark pointer-events-none absolute inset-0" />
        <div className="relative flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.16em] text-zinc-400">
          <span>Model Evaluation</span>
          <span className="text-blue-400">validation_split=0.2</span>
        </div>
        <div className="relative mt-auto grid grid-cols-12 items-end gap-1.5 pt-8">
          {[36, 48, 42, 61, 58, 72, 69, 81, 78, 88, 84, 94].map((h, i) => (
            <div
              key={i}
              className={`w-full rounded-t-[2px] ${i >= 9 ? 'bg-[#2563EB]' : i === 7 ? 'bg-blue-400/80' : 'bg-white/20'}`}
              style={{ height: `${h}px` }}
            />
          ))}
        </div>
        <div className="relative mt-4 flex items-center justify-between border-t border-white/10 pt-3 font-mono text-[10px] text-zinc-400">
          <span>baseline → tuned pipeline</span>
          <span className="text-white">ROC / F1 Track</span>
        </div>
      </div>
    );
  }

  if (variant === 'plate-frontend' || variant === 'plate-web') {
    return (
      <div className={`relative flex h-full w-full flex-col justify-between overflow-hidden bg-[#F8FAFC] p-6 text-[#171717] ${className}`}>
        <div className="flex items-center justify-between">
          <div className="flex gap-1.5">
            <span className="h-2.5 w-2.5 rounded-full bg-zinc-300" />
            <span className="h-2.5 w-2.5 rounded-full bg-zinc-300" />
            <span className="h-2.5 w-2.5 rounded-full bg-[#2563EB]" />
          </div>
          <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#52525B]">UI Grid / 12-Col</span>
        </div>
        <div className="my-auto space-y-3 py-5">
          <div className="h-2 w-20 rounded-full bg-[#2563EB]" />
          <div className="font-display text-2xl font-bold tracking-tight text-[#171717]">
            Clean System.
          </div>
          <div className="grid grid-cols-3 gap-2.5 pt-2">
            <div className="h-14 rounded-lg border border-[#E5E7EB] bg-white p-2.5">
              <div className="h-1.5 w-8 rounded bg-zinc-300" />
              <div className="mt-2 h-1 w-12 rounded bg-zinc-200" />
            </div>
            <div className="h-14 rounded-lg border border-blue-200 bg-[#EFF6FF] p-2.5">
              <div className="h-1.5 w-10 rounded bg-[#2563EB]" />
              <div className="mt-2 h-1 w-12 rounded bg-blue-200" />
            </div>
            <div className="h-14 rounded-lg border border-[#E5E7EB] bg-white p-2.5">
              <div className="h-1.5 w-6 rounded bg-[#171717]" />
              <div className="mt-2 h-1 w-10 rounded bg-zinc-200" />
            </div>
          </div>
        </div>
        <div className="flex items-center justify-between border-t border-[#E5E7EB] pt-3 font-mono text-[10px] text-[#52525B]">
          <span>360px → 1440px+</span>
          <span className="font-medium text-[#171717]">Accessible DOM</span>
        </div>
      </div>
    );
  }

  if (variant === 'plate-summary') {
    return (
      <div className={`relative flex h-full w-full flex-col justify-between overflow-hidden bg-[#F8FAFC] p-8 text-[#171717] ${className}`}>
        <div className="hairline-grid-light pointer-events-none absolute inset-0" />
        <div className="relative flex items-center justify-between font-mono text-[11px] uppercase tracking-[0.16em] text-[#52525B]">
          <span>Capstone Verification</span>
          <span className="font-semibold text-[#2563EB]">Stage 05</span>
        </div>
        <div className="relative space-y-4">
          {['Repository & Architecture Docs', 'Live Project Walkthrough', 'Mentor Evaluation Notes', 'Internship Completion Record'].map((item, i) => (
            <div key={item} className="flex items-center justify-between border-b border-[#E5E7EB] pb-3">
              <span className="font-display text-lg font-semibold text-[#171717]">{item}</span>
              <span className="font-mono text-xs font-semibold text-[#2563EB]">0{i + 1}</span>
            </div>
          ))}
        </div>
        <div className="relative font-mono text-[10px] uppercase tracking-[0.14em] text-[#52525B]">
          Ed-Tech Academy · Portfolio Standard
        </div>
      </div>
    );
  }

  const lines =
    snippet && snippet.length > 0
      ? snippet
      : variant === 'plate-backend'
      ? [
          'POST /api/v1/auth/session   200 OK   42ms',
          'GET  /api/v1/courses        200 OK   14ms',
          'POST /api/v1/enquiries      201 OK   28ms',
          'GET  /api/v1/admin/export   401 Guarded',
        ]
      : [
          'class ProjectPipeline:',
          '    def build(self, spec: Spec) -> Artifact:',
          '        data = validate_inputs(spec.source)',
          '        return deploy(self.evaluate(data))',
        ];

  return (
    <div className={`relative flex h-full w-full flex-col justify-between overflow-hidden bg-[#111317] p-6 text-white ${className}`}>
      <div className="hairline-grid-dark pointer-events-none absolute inset-0" />
      <div className="relative flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.16em] text-zinc-400">
        <span>{variant === 'plate-backend' ? 'API Trace' : 'Source Lab'}</span>
        <span className="inline-flex items-center gap-1.5 text-blue-400">
          <span className="h-1.5 w-1.5 rounded-full bg-[#2563EB]" />
          live blueprint
        </span>
      </div>
      <div className="relative my-auto rounded-lg border border-white/10 bg-[#181B22] p-4 font-mono text-[11px] leading-relaxed sm:text-xs">
        {lines.map((line, i) => (
          <div key={i} className="flex gap-3 whitespace-pre-wrap break-all">
            <span className="select-none text-zinc-500">{String(i + 1).padStart(2, '0')}</span>
            <span className={i === lines.length - 1 ? 'text-blue-400' : 'text-zinc-200'}>{line}</span>
          </div>
        ))}
      </div>
      <div className="relative flex items-center justify-between border-t border-white/10 pt-3 font-mono text-[10px] text-zinc-400">
        <span>Modular · Typed · Tested</span>
        <span className="text-white">Ed-Tech Lab</span>
      </div>
    </div>
  );
}

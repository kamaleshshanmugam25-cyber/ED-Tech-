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

export function VisualPlate({ variant, alt = 'VDRAT Academy learning environment', className = '', snippet, eager = false }: VisualPlateProps) {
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
      <div className={`relative flex h-full w-full flex-col justify-between overflow-hidden bg-charcoal p-6 text-ivory ${className}`}>
        <div className="hairline-grid-dark pointer-events-none absolute inset-0 opacity-60" />
        <div className="relative flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.18em] text-mutedDark">
          <span>Model Evaluation</span>
          <span className="text-cobalt">validation_split=0.2</span>
        </div>
        <div className="relative mt-auto grid grid-cols-12 items-end gap-1.5 pt-8">
          {[36, 48, 42, 61, 58, 72, 69, 81, 78, 88, 84, 94].map((h, i) => (
            <div key={i} className="flex flex-col items-center gap-1.5">
              <div
                className={`w-full rounded-t-[2px] ${i >= 9 ? 'bg-cobalt' : i === 7 ? 'bg-vermilion' : 'bg-ivory/20'}`}
                style={{ height: `${h}px` }}
              />
            </div>
          ))}
        </div>
        <div className="relative mt-4 flex items-center justify-between border-t border-slateLine pt-3 font-mono text-[10px] text-mutedDark">
          <span>baseline → tuned pipeline</span>
          <span className="text-ivory">ROC / F1 Track</span>
        </div>
      </div>
    );
  }

  if (variant === 'plate-frontend' || variant === 'plate-web') {
    return (
      <div className={`relative flex h-full w-full flex-col justify-between overflow-hidden bg-[#10141B] p-6 text-ivory ${className}`}>
        <div className="flex items-center justify-between">
          <div className="flex gap-1.5">
            <span className="h-2.5 w-2.5 rounded-full bg-vermilion/80" />
            <span className="h-2.5 w-2.5 rounded-full bg-ivory/25" />
            <span className="h-2.5 w-2.5 rounded-full bg-cobalt/80" />
          </div>
          <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-mutedDark">UI Grid / 12-Col</span>
        </div>
        <div className="my-auto space-y-3 py-6">
          <div className="h-2.5 w-24 rounded-full bg-cobalt" />
          <div className="font-display text-2xl font-semibold tracking-tight text-ivory">
            Fluid System.
          </div>
          <div className="grid grid-cols-3 gap-2 pt-2">
            <div className="h-14 rounded-sm border border-slateLine bg-graphite/80 p-2">
              <div className="h-1.5 w-8 rounded bg-ivory/40" />
              <div className="mt-2 h-1 w-12 rounded bg-ivory/20" />
            </div>
            <div className="h-14 rounded-sm border border-cobalt/50 bg-cobalt/15 p-2">
              <div className="h-1.5 w-10 rounded bg-cobalt" />
              <div className="mt-2 h-1 w-12 rounded bg-ivory/30" />
            </div>
            <div className="h-14 rounded-sm border border-slateLine bg-graphite/80 p-2">
              <div className="h-1.5 w-6 rounded bg-vermilion" />
              <div className="mt-2 h-1 w-10 rounded bg-ivory/20" />
            </div>
          </div>
        </div>
        <div className="flex items-center justify-between border-t border-slateLine pt-3 font-mono text-[10px] text-mutedDark">
          <span>360px → 1440px+</span>
          <span className="text-ivory">Accessible DOM</span>
        </div>
      </div>
    );
  }

  if (variant === 'plate-summary') {
    return (
      <div className={`relative flex h-full w-full flex-col justify-between overflow-hidden bg-sand p-8 text-ink ${className}`}>
        <div className="hairline-grid-light pointer-events-none absolute inset-0" />
        <div className="relative flex items-center justify-between font-mono text-[11px] uppercase tracking-[0.18em] text-mutedLight">
          <span>Capstone Verification</span>
          <span className="text-vermilion">Stage 05</span>
        </div>
        <div className="relative space-y-4">
          {['Repository & Architecture Docs', 'Live Project Walkthrough', 'Mentor Evaluation Notes', 'Internship Completion Record'].map((item, i) => (
            <div key={item} className="flex items-center justify-between border-b border-stoneLine pb-3">
              <span className="font-display text-lg font-medium">{item}</span>
              <span className="font-mono text-xs text-cobalt">0{i + 1}</span>
            </div>
          ))}
        </div>
        <div className="relative font-mono text-[10px] uppercase tracking-[0.16em] text-mutedLight">
          VDRAT Academy · Portfolio Standard
        </div>
      </div>
    );
  }

  // Default: plate-python / plate-backend / plate-code / plate-py / plate-fullstack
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
    <div className={`relative flex h-full w-full flex-col justify-between overflow-hidden bg-[#0E1116] p-6 text-ivory ${className}`}>
      <div className="hairline-grid-dark pointer-events-none absolute inset-0 opacity-50" />
      <div className="relative flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.18em] text-mutedDark">
        <span>{variant === 'plate-backend' ? 'API Trace' : 'Source Lab'}</span>
        <span className="inline-flex items-center gap-1.5 text-vermilion">
          <span className="h-1.5 w-1.5 rounded-full bg-vermilion" />
          live blueprint
        </span>
      </div>
      <div className="relative my-auto rounded-sm border border-slateLine bg-obsidian/90 p-4 font-mono text-[11px] leading-relaxed text-ivory/90 sm:text-xs">
        {lines.map((line, i) => (
          <div key={i} className="flex gap-3 whitespace-pre-wrap break-all">
            <span className="select-none text-mutedDark/60">{String(i + 1).padStart(2, '0')}</span>
            <span className={i === lines.length - 1 ? 'text-cobalt' : 'text-ivory/85'}>{line}</span>
          </div>
        ))}
      </div>
      <div className="relative flex items-center justify-between border-t border-slateLine pt-3 font-mono text-[10px] text-mutedDark">
        <span>Modular · Typed · Tested</span>
        <span className="text-ivory">VDRAT Lab</span>
      </div>
    </div>
  );
}

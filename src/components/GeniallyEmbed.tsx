import React, { useState } from 'react';
import { ExternalLink, Maximize2, Minimize2, Info, Sparkles } from 'lucide-react';
import { GeniallyResource } from '../types';

interface GeniallyEmbedProps {
  resource: GeniallyResource;
  onSwitchNative?: () => void;
  compact?: boolean;
}

export const GeniallyEmbed: React.FC<GeniallyEmbedProps> = ({
  resource,
  onSwitchNative,
  compact = false,
}) => {
  const [expanded, setExpanded] = useState(false);

  return (
    <div
      className={`overflow-hidden rounded-3xl border border-forest/15 bg-forest-deep text-parchment shadow-tactile ${
        expanded ? 'fixed inset-3 z-50 flex flex-col' : ''
      }`}
    >
      {/* Top Bar */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 bg-forest px-4 py-3 sm:px-5">
        <div className="flex min-w-0 items-center gap-2.5">
          <span className="pill-badge bg-emeraldMint/15 text-emeraldMint">Genially Connected</span>
          <span className="truncate text-sm font-bold text-parchment">{resource.title}</span>
        </div>
        <div className="flex items-center gap-2">
          {onSwitchNative && !expanded && (
            <button
              onClick={onSwitchNative}
              className="focus-ring inline-flex items-center gap-1.5 rounded-full bg-emeraldMint px-3 py-1.5 text-xs font-bold text-forest-deep transition hover:brightness-105"
            >
              <Sparkles className="h-3.5 w-3.5" />
              Switch to Native Mode
            </button>
          )}
          <a
            href={resource.url}
            target="_blank"
            rel="noopener noreferrer"
            className="focus-ring inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-white/10 px-3 py-1.5 text-xs font-semibold text-parchment transition hover:bg-white/20"
          >
            <ExternalLink className="h-3.5 w-3.5" />
            Open in Genially
          </a>
          <button
            onClick={() => setExpanded((e) => !e)}
            aria-label={expanded ? 'Exit fullscreen frame' : 'Expand fullscreen frame'}
            className="focus-ring inline-flex h-8 w-8 items-center justify-center rounded-full border border-white/20 bg-white/10 text-parchment transition hover:bg-white/20"
          >
            {expanded ? <Minimize2 className="h-4 w-4" /> : <Maximize2 className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {/* Responsive 16:9 Iframe */}
      <div
        className={`relative w-full bg-[#102420] ${
          expanded ? 'flex-1' : compact ? 'pb-[56.25%]' : 'pb-[56.25%]'
        }`}
      >
        <iframe
          src={resource.url}
          title={`${resource.title} — Genially`}
          className="absolute inset-0 h-full w-full border-0"
          allow="fullscreen; microphone; clipboard-write"
          allowFullScreen
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
        />
      </div>

      {/* Honest Fallback Guidance */}
      <div className="flex flex-wrap items-center justify-between gap-2 bg-forest/95 px-4 py-2.5 text-xs text-parchment/75 sm:px-5">
        <div className="flex items-center gap-2">
          <Info className="h-3.5 w-3.5 shrink-0 text-emeraldMint" />
          <span>
            If a Genially project is private or domain-restricted by its owner, use{' '}
            <strong className="text-parchment">Open in Genially</strong> or switch to our built-in{' '}
            <strong className="text-emeraldMint">Native Speaking Edition</strong>.
          </span>
        </div>
        <span className="font-mono text-[11px] text-parchment/60">{resource.cefrRange}</span>
      </div>
    </div>
  );
};

import React from 'react';
import {
  BookOpen,
  Bot,
  Brain,
  Calculator,
  Compass,
  FileText,
  FlaskConical,
  Gamepad2,
  Globe,
  Grid3X3,
  Heart,
  Layers,
  Leaf,
  Orbit,
  PenTool,
  Puzzle,
  Scale,
  Sparkles,
  Type,
  Wrench,
  Zap,
  BarChart3,
} from 'lucide-react';
import type { CatalogItem, DoorKey } from '../data/catalog';

export const BrandMark: React.FC<{ className?: string }> = ({ className = 'h-9' }) => (
  <div className={`inline-flex items-center gap-2 select-none ${className}`}>
    <span
      className="inline-flex h-10 w-10 items-center justify-center rounded-2xl border-[3px] border-[var(--edge)] bg-[var(--sun)] text-[var(--edge)] shadow-[0_3px_0_var(--edge)]"
      aria-hidden="true"
    >
      <Sparkles className="h-5 w-5 fill-[#1B2447]/15 stroke-[2.6]" />
    </span>
    <span className="font-display text-[1.65rem] leading-none tracking-wide text-[var(--ink)]">
      Aula<span className="text-[#FF8A1F]">Viva</span>
    </span>
  </div>
);

export const DoorIcon: React.FC<{ door: DoorKey; className?: string }> = ({
  door,
  className = 'h-12 w-12',
}) => {
  switch (door) {
    case 'areas':
      return <BookOpen className={className} strokeWidth={2.3} />;
    case 'tools':
      return <Wrench className={className} strokeWidth={2.3} />;
    case 'games':
      return <Gamepad2 className={className} strokeWidth={2.3} />;
    case 'simulations':
      return <FlaskConical className={className} strokeWidth={2.3} />;
    case 'resources':
      return <FileText className={className} strokeWidth={2.3} />;
  }
};

export const ToolIcon: React.FC<{ icon: CatalogItem['icon']; className?: string }> = ({
  icon,
  className = 'h-6 w-6',
}) => {
  const props = { className, strokeWidth: 2.3 };
  switch (icon) {
    case 'pen':
      return <PenTool {...props} />;
    case 'grid':
      return <Grid3X3 {...props} />;
    case 'book':
      return <BookOpen {...props} />;
    case 'type':
      return <Type {...props} />;
    case 'calc':
      return <Calculator {...props} />;
    case 'bar':
      return <BarChart3 {...props} />;
    case 'abacus':
      return <Layers {...props} />;
    case 'compass':
      return <Compass {...props} />;
    case 'layers':
      return <Layers {...props} />;
    case 'zap':
      return <Zap {...props} />;
    case 'brain':
      return <Brain {...props} />;
    case 'scale':
      return <Scale {...props} />;
    case 'globe':
      return <Globe {...props} />;
    case 'leaf':
      return <Leaf {...props} />;
    case 'heart':
      return <Heart {...props} />;
    case 'orbit':
      return <Orbit {...props} />;
    case 'bot':
      return <Bot {...props} />;
    case 'puzzle':
      return <Puzzle {...props} />;
    case 'file':
      return <FileText {...props} />;
    case 'sparkles':
      return <Sparkles {...props} />;
  }
};

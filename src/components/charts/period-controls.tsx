import { NavHeader } from '@/components/ui/nav-header';
import { SegmentedControl, type SegmentOption } from '@/components/ui/segmented-control';
import type { usePeriod } from '@/hooks/use-period';
import type { PeriodMode } from '@/types';

const MODES: SegmentOption<PeriodMode>[] = [
  { value: 'w', label: 'Semanal' },
  { value: 'm', label: 'Mensual' },
  { value: 'y', label: 'Anual' },
];

/** Selector Semanal/Mensual/Anual + navegación ‹ período ›. */
export function PeriodControls({ period }: { period: ReturnType<typeof usePeriod> }) {
  return (
    <>
      <SegmentedControl options={MODES} value={period.mode} onChange={period.setMode} />
      <NavHeader
        title={period.label}
        onPrevious={period.goPrevious}
        onNext={period.goNext}
        nextDisabled={period.isCurrent}
      />
    </>
  );
}

import { AvatarPicker } from '@/components/avatar/avatar-picker';
import { Button, ButtonRow } from '@/components/ui/button';
import { SheetHeader } from '@/components/ui/sheet-header';
import { useAppData } from '@/context/app-data';
import { useSheets } from '@/context/sheets';

/** Cambiar el animalito del avatar (sin límite). */
export function AvatarSheet() {
  const { state, setAvatar } = useAppData();
  const { close } = useSheets();

  return (
    <>
      <SheetHeader title="Tu animalito" subtitle="Elige el que más te guste" />
      <AvatarPicker value={state.avatar} onChange={setAvatar} />
      <ButtonRow>
        <Button label="Listo" variant="primary" grow onPress={close} />
      </ButtonRow>
    </>
  );
}

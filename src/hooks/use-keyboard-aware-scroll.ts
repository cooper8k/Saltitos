import { useFocusEffect } from 'expo-router';
import { useCallback, useRef, useState } from 'react';
import {
  Keyboard,
  Platform,
  TextInput,
  type NativeScrollEvent,
  type NativeSyntheticEvent,
  type ScrollViewInstance,
} from 'react-native';

/** Espacio libre que queda entre el campo y el teclado. */
const GAP = 24;

const SHOW_EVENT = Platform.OS === 'ios' ? 'keyboardWillShow' : 'keyboardDidShow';
const HIDE_EVENT = Platform.OS === 'ios' ? 'keyboardWillHide' : 'keyboardDidHide';

/**
 * Evita que el teclado tape el campo que se está editando:
 * agrega espacio al final del scroll y, si el campo quedó debajo del teclado,
 * desplaza la pantalla hasta dejarlo visible. Solo actúa en la pantalla visible.
 */
export function useKeyboardAwareScroll() {
  const scrollRef = useRef<ScrollViewInstance>(null);
  const scrollY = useRef(0);
  const [keyboardSpace, setKeyboardSpace] = useState(0);

  useFocusEffect(
    useCallback(() => {
      const show = Keyboard.addListener(SHOW_EVENT, (e) => {
        setKeyboardSpace(e.endCoordinates.height);
        const keyboardTop = e.endCoordinates.screenY;
        // Espera a que se aplique el espacio extra antes de desplazar.
        setTimeout(() => {
          TextInput.State.currentlyFocusedInput()?.measureInWindow((_x, y, _w, h) => {
            const overlap = y + h + GAP - keyboardTop;
            if (overlap > 0) scrollRef.current?.scrollTo({ y: scrollY.current + overlap, animated: true });
          });
        }, 60);
      });
      const hide = Keyboard.addListener(HIDE_EVENT, () => setKeyboardSpace(0));
      return () => {
        show.remove();
        hide.remove();
      };
    }, []),
  );

  const onScroll = useCallback((e: NativeSyntheticEvent<NativeScrollEvent>) => {
    scrollY.current = e.nativeEvent.contentOffset.y;
  }, []);

  return { scrollRef, onScroll, keyboardSpace };
}

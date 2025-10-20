import { useRef } from "react";
import { Animated } from "react-native";

export default function useAnimations() {
  const map = useRef(new Map()).current;

  const getAnim = (id) => {
    if (!map.has(id)) {
      map.set(id, new Animated.Value(0));
    }
    return map.get(id);
  };

  const animateIn = (id) => {
    const a = getAnim(id);
    Animated.timing(a, { toValue: 1, duration: 500, useNativeDriver: true }).start();
  };

  const animateOut = (id, cb) => {
    const a = getAnim(id);
    Animated.timing(a, { toValue: 0, duration: 300, useNativeDriver: true }).start(() => {
      cb?.();
      map.delete(id);
    });
  };

  return { getAnim, animateIn, animateOut };
}

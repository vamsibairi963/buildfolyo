import { useSyncExternalStore } from "react";

const subscribe = () => () => {};

// Keep the initial browser render consistent with the server snapshot.
export function useMounted() {
  return useSyncExternalStore(subscribe, () => true, () => false);
}

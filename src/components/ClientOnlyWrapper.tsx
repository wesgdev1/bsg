"use client";

import { useSyncExternalStore, type ReactNode } from "react";

interface ClientOnlyWrapperProps {
  children: ReactNode;
  fallback?: ReactNode;
}

const subscribe = () => () => {};
const clientSnapshot = () => true;
const serverSnapshot = () => false;

export default function ClientOnlyWrapper({
  children,
  fallback = null,
}: ClientOnlyWrapperProps) {
  const hydrated = useSyncExternalStore(subscribe, clientSnapshot, serverSnapshot);
  return hydrated ? children : fallback;
}

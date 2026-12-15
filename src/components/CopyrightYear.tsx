"use client";

import { useSyncExternalStore } from "react";

const subscribe = () => () => {};
const getYear = () => new Date().getFullYear();
// Prerendered HTML carries the build year; the browser swaps in the current one.
const BUILD_YEAR = new Date().getFullYear();
const getServerYear = () => BUILD_YEAR;

/** Renders the current year without a setState-in-effect re-render. */
export default function CopyrightYear() {
  return <>{useSyncExternalStore(subscribe, getYear, getServerYear)}</>;
}

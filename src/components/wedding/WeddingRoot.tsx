"use client";

import { useSearchParams } from "next/navigation";
import Invitation from "./Invitation";
import GuestManager from "./GuestManager";

/**
 * Router root:
 *   /           → undangan
 *   /?manage    → guest manager (tema ijo)
 */
export default function WeddingRoot() {
  const params = useSearchParams();
  if (params.get("manage") !== null) {
    return <GuestManager />;
  }
  return <Invitation />;
}

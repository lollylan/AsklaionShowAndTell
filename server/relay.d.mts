import type { Server } from 'node:http';
import type { Server as HttpsServer } from 'node:https';
import type { VORGABEN } from './einstellungen.mjs';

export const SYNC_PFAD: string;
export const STANDARD_RAUM: string;
export function normalisiereRaum(roh: unknown): string;
export function haengeRelayAn(
  httpServer: Server | HttpsServer,
  optionen?: { dolmetscher?: typeof VORGABEN.dolmetscher },
): unknown;

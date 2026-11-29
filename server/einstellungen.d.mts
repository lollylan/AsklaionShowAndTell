export const VORGABEN: {
  https: { zertifikat: string; schluessel: string };
  dolmetscher: {
    an: boolean;
    erkennung: { url: string; modell: string; schluessel: string };
    uebersetzung: { url: string; modell: string; schluessel: string; zusatz: Record<string, unknown> };
    pauseMs: number;
    hoechstdauerMs: number;
  };
};
export function liesEinstellungen(): typeof VORGABEN;

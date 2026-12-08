export const VORGABEN: {
  https: { zertifikat: string; schluessel: string };
  dolmetscher: {
    an: boolean;
    erkennung: { url: string; modell: string; schluessel: string };
    uebersetzung: { url: string; modell: string; schluessel: string; zusatz: Record<string, unknown> };
    pauseMs: number;
    hoechstdauerMs: number;
  };
  transkription: {
    an: boolean;
    erkennung: { url: string; modell: string; schluessel: string } | null;
    zusammenfassung: {
      url: string;
      modell: string;
      schluessel: string;
      kontext: number;
      temperatur: number;
      zusatz: Record<string, unknown>;
    };
    hinweis: string;
    abschnittS: number;
    abschnittHoechstS: number;
    formate: string;
    normbefunde: string;
  };
};
export function liesEinstellungen(): typeof VORGABEN;

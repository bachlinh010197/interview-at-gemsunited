interface Window {
  gtag?: (...args: unknown[]) => void;
  dataLayer?: Record<string, unknown>[];
  fbq?: (...args: unknown[]) => void;
  ttq?: { track: (...args: unknown[]) => void; page: () => void; load: (id: string) => void };
}

import { Ga4 } from './Ga4';
import { MetaPixel } from './MetaPixel';
import { TikTokPixel } from './TikTokPixel';

export function AnalyticsProvider() {
  return (
    <>
      <Ga4 />
      <MetaPixel />
      <TikTokPixel />
    </>
  );
}

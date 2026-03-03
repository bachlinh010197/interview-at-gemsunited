export const analyticsConfig = {
  ga4: { id: process.env.NEXT_PUBLIC_GA4_ID || '', enabled: !!process.env.NEXT_PUBLIC_GA4_ID },
  metaPixel: { id: process.env.NEXT_PUBLIC_META_PIXEL_ID || '', enabled: !!process.env.NEXT_PUBLIC_META_PIXEL_ID },
  tiktokPixel: { id: process.env.NEXT_PUBLIC_TIKTOK_PIXEL_ID || '', enabled: !!process.env.NEXT_PUBLIC_TIKTOK_PIXEL_ID },
};

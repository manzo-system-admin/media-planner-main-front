export const SERVICE_ICON_ASSETS = {
  ipo: "/images/service-icons/deployed_code_account.png",
  pr: "/images/service-icons/support_agent.png",
  ir: "/images/service-icons/android_cell_4_bar.png",
  video: "/images/service-icons/play_circle.png",
  portrait: "/images/service-icons/photo_camera_back.png",
  website: "/images/service-icons/language.png",
} as const;

export type SiteServiceIconKey = keyof typeof SERVICE_ICON_ASSETS;

export const SERVICE_ICON_LABELS: Record<SiteServiceIconKey, string> = {
  ipo: "IPO Service",
  pr: "PR Consultant",
  ir: "IR Services",
  video: "VDO Corporate",
  portrait: "Portrait Photography",
  website: "Website Service",
};

const ICON_IDENTITIES: Array<[SiteServiceIconKey, RegExp]> = [
  ["portrait", /portrait|photograph|photo/],
  ["ipo", /ipo|po service/],
  ["website", /website|web service/],
  ["video", /video|vdo/],
  ["ir", /ir service|(^|[\s-])ir([\s-]|$)/],
  ["pr", /pr consultant|pr-service|pr service|(^|[\s-])pr([\s-]|$)|consultant/],
];

/** Prefer the icon saved in CMS; infer a suitable icon for older records. */
export function getServiceIconKey(service: {
  icon?: string | null;
  slug?: string | null;
  title?: string | null;
}): SiteServiceIconKey | null {
  const savedIcon = service.icon as SiteServiceIconKey | undefined;
  if (savedIcon && savedIcon in SERVICE_ICON_ASSETS) return savedIcon;

  const identity = `${service.slug ?? ""} ${service.title ?? ""}`.toLowerCase();
  return ICON_IDENTITIES.find(([, pattern]) => pattern.test(identity))?.[0] ?? null;
}

export function getServiceIconAsset(service: {
  icon?: string | null;
  slug?: string | null;
  title?: string | null;
}): string | null {
  const key = getServiceIconKey(service);
  return key ? SERVICE_ICON_ASSETS[key] : null;
}

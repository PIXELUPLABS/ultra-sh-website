import type { Metadata, Viewport } from "next";
import { SiteFooter } from "@/components/layout/site-footer";
import { SiteNav } from "@/components/layout/site-nav";
import { fontVariables } from "@/config/fonts";
import { site } from "@/config/site";
import { ROOT_SCALE_BOOT_SCRIPT } from "@/lib/dom/root-scale";
import { img } from "@/lib/utils/asset";
import "./globals.css";

export const metadata: Metadata = {
  title: site.title,
  description: site.description,
  icons: { icon: { url: img("logo-mark.svg"), type: "image/svg+xml" } },
};

export const viewport: Viewport = {
  themeColor: site.themeColor,
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    // the boot script sets the root's scale and loading class before hydration
    <html lang="en" className={fontVariables} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: ROOT_SCALE_BOOT_SCRIPT }} />
      </head>
      <body>
        <SiteNav />
        {children}
        <SiteFooter />
      </body>
    </html>
  );
}

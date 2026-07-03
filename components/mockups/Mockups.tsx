/**
 * Mockups — handcrafted, dependency-free UI previews used in the Work section.
 * Three flavours: a headless storefront, a Shopify-style admin dashboard with
 * an analytics chart, and a mobile PDP. All pure CSS/SVG so they stay crisp,
 * theme-consistent and add nothing to the image payload.
 */

function BrowserChrome({ url }: { url: string }) {
  return (
    <div className="flex items-center gap-2 border-b border-white/10 bg-white/[0.03] px-3 py-2.5">
      <span className="h-2.5 w-2.5 rounded-full bg-[#ff5f57]" />
      <span className="h-2.5 w-2.5 rounded-full bg-[#febc2e]" />
      <span className="h-2.5 w-2.5 rounded-full bg-[#28c840]" />
      <div className="ml-3 flex-1 truncate rounded-md bg-black/40 px-3 py-1 text-[10px] text-white/40">
        {url}
      </div>
    </div>
  );
}

/** Headless storefront hero + product grid. */
export function StorefrontMockup() {
  return (
    <div className="h-full overflow-hidden rounded-xl border border-white/10 bg-ink-soft">
      <BrowserChrome url="maison-lumiere.com" />
      <div className="flex items-center justify-between px-4 py-3">
        <div className="text-xs font-semibold tracking-[0.2em] text-white/80">MAISON</div>
        <div className="flex gap-3 text-[9px] text-white/40">
          <span>Shop</span>
          <span>Collections</span>
          <span>Journal</span>
        </div>
        <div className="h-4 w-4 rounded-full border border-white/20" />
      </div>
      <div className="relative mx-4 mb-4 overflow-hidden rounded-lg bg-gradient-to-br from-violet-deep/40 via-ink to-shopify-deep/30 p-4">
        <div className="max-w-[60%]">
          <div className="mb-2 h-2 w-16 rounded-full bg-white/30" />
          <div className="mb-1.5 h-3 w-full rounded-full bg-white/70" />
          <div className="mb-3 h-3 w-3/4 rounded-full bg-white/70" />
          <div className="inline-block rounded-full bg-shopify px-3 py-1 text-[8px] font-bold text-ink">
            Shop the edit
          </div>
        </div>
        <div className="absolute -right-4 -top-2 h-24 w-24 rounded-full bg-violet-glow/30 blur-2xl" />
      </div>
      <div className="grid grid-cols-3 gap-2 px-4 pb-4">
        {[0, 1, 2].map((i) => (
          <div key={i} className="space-y-1.5">
            <div className="aspect-[3/4] rounded-md bg-gradient-to-b from-white/10 to-white/[0.03]" />
            <div className="h-1.5 w-3/4 rounded-full bg-white/20" />
            <div className="h-1.5 w-1/2 rounded-full bg-shopify/50" />
          </div>
        ))}
      </div>
    </div>
  );
}

/** Shopify-style admin with KPI tiles + an area chart. */
export function DashboardMockup() {
  // Static area-chart path (revenue trend).
  const points = [8, 14, 11, 20, 17, 26, 22, 32, 30, 40];
  const w = 260;
  const h = 70;
  const step = w / (points.length - 1);
  const max = 44;
  const line = points
    .map((p, i) => `${i === 0 ? "M" : "L"} ${i * step} ${h - (p / max) * h}`)
    .join(" ");
  const area = `${line} L ${w} ${h} L 0 ${h} Z`;

  return (
    <div className="h-full overflow-hidden rounded-xl border border-white/10 bg-ink-soft">
      <BrowserChrome url="admin.shopify.com/store/northwind" />
      <div className="flex">
        {/* Sidebar */}
        <div className="hidden w-24 shrink-0 space-y-2 border-r border-white/10 p-3 sm:block">
          {["Home", "Orders", "Products", "Customers", "Analytics"].map((s, i) => (
            <div
              key={s}
              className={`flex items-center gap-1.5 rounded-md px-1.5 py-1 text-[8px] ${
                i === 4 ? "bg-shopify/15 text-shopify" : "text-white/40"
              }`}
            >
              <span className="h-2 w-2 rounded-sm bg-current opacity-60" />
              {s}
            </div>
          ))}
        </div>
        {/* Main */}
        <div className="flex-1 space-y-3 p-4">
          <div className="grid grid-cols-3 gap-2">
            {[
              { k: "Sales", v: "$284k", d: "+18%" },
              { k: "Orders", v: "3,420", d: "+12%" },
              { k: "CVR", v: "3.9%", d: "+0.6%" },
            ].map((c) => (
              <div key={c.k} className="rounded-lg border border-white/10 bg-white/[0.03] p-2">
                <div className="text-[8px] text-white/40">{c.k}</div>
                <div className="text-sm font-bold text-white">{c.v}</div>
                <div className="text-[8px] font-semibold text-shopify">{c.d}</div>
              </div>
            ))}
          </div>
          <div className="rounded-lg border border-white/10 bg-white/[0.03] p-3">
            <div className="mb-2 flex items-center justify-between">
              <span className="text-[9px] text-white/50">Revenue · last 30 days</span>
              <span className="text-[9px] font-semibold text-shopify">$284,120</span>
            </div>
            <svg viewBox={`0 0 ${w} ${h}`} className="w-full" preserveAspectRatio="none">
              <defs>
                <linearGradient id="rev" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#5fe08e" stopOpacity="0.5" />
                  <stop offset="100%" stopColor="#5fe08e" stopOpacity="0" />
                </linearGradient>
              </defs>
              <path d={area} fill="url(#rev)" />
              <path d={line} fill="none" stroke="#5fe08e" strokeWidth="1.6" />
            </svg>
          </div>
        </div>
      </div>
    </div>
  );
}

/** Mobile PDP inside a phone frame. */
export function MobileMockup() {
  return (
    <div className="mx-auto flex h-full items-center justify-center">
      <div className="relative w-[180px] rounded-[2rem] border border-white/15 bg-ink p-2 shadow-glow-violet">
        <div className="absolute left-1/2 top-2 z-10 h-4 w-16 -translate-x-1/2 rounded-full bg-black" />
        <div className="overflow-hidden rounded-[1.6rem] bg-ink-soft">
          <div className="relative aspect-square bg-gradient-to-br from-shopify-deep/40 via-ink to-violet-deep/40">
            <div className="absolute right-2 top-2 rounded-full bg-shopify px-2 py-0.5 text-[7px] font-bold text-ink">
              -20%
            </div>
            <div className="absolute bottom-2 left-2 h-10 w-10 rounded-full bg-white/10 backdrop-blur" />
          </div>
          <div className="space-y-2 p-3">
            <div className="h-2 w-2/3 rounded-full bg-white/70" />
            <div className="flex items-center gap-1">
              <div className="text-xs font-bold text-white">$48</div>
              <div className="text-[8px] text-white/30 line-through">$60</div>
            </div>
            <div className="flex gap-1">
              {["S", "M", "L"].map((s, i) => (
                <div
                  key={s}
                  className={`flex h-5 w-5 items-center justify-center rounded-md text-[8px] ${
                    i === 1 ? "bg-white text-ink" : "border border-white/15 text-white/50"
                  }`}
                >
                  {s}
                </div>
              ))}
            </div>
            <div className="rounded-full bg-shopify py-1.5 text-center text-[8px] font-bold text-ink">
              Add to cart · Free shipping
            </div>
            <div className="flex items-center justify-center gap-1 text-[7px] text-white/40">
              <span className="h-1 w-1 rounded-full bg-shopify" /> Ships in 24h · 1.3s load
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export function Mockup({ kind }: { kind: "storefront" | "dashboard" | "mobile" }) {
  if (kind === "dashboard") return <DashboardMockup />;
  if (kind === "mobile") return <MobileMockup />;
  return <StorefrontMockup />;
}

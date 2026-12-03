import { Calendar, Clock, MapPin, Search, ShoppingBag, Star, Utensils } from 'lucide-react';

export type MockupFidelity = 'hifi' | 'wireframe';
export type MockupViewport = 'desktop' | 'mobile';

interface ProjectMockupProps {
  projectId: string;
  fidelity: MockupFidelity;
  viewport?: MockupViewport;
  featured?: boolean;
}

export function ProjectMockup({
  projectId,
  fidelity,
  viewport = 'desktop',
  featured = false,
}: ProjectMockupProps) {
  const isWireframe = fidelity === 'wireframe';
  const isMobile = viewport === 'mobile';

  const containerHeight = featured ? 'h-[290px] sm:h-[330px]' : 'h-[220px]';

  return (
    <div
      className={`relative w-full overflow-hidden rounded-xl border transition-colors duration-200 ${containerHeight} ${
        isWireframe
          ? 'border-blue-200 bg-[#F8FAFC]'
          : 'border-zinc-200/90 bg-zinc-50'
      }`}
      style={
        isWireframe
          ? {
              backgroundImage:
                'linear-gradient(to right, rgba(37,99,235,0.06) 1px, transparent 1px), linear-gradient(to bottom, rgba(37,99,235,0.06) 1px, transparent 1px)',
              backgroundSize: '20px 20px',
            }
          : undefined
      }
    >
      <div
        className={`flex h-full w-full items-center justify-center ${
          isMobile ? 'p-4' : 'p-3 sm:p-4'
        }`}
      >
        <div
          className={`h-full overflow-hidden rounded-lg border shadow-xs transition-all duration-200 ${
            isMobile ? 'w-[220px]' : 'w-full'
          } ${
            isWireframe
              ? 'border-blue-300/80 bg-white'
              : 'border-zinc-200 bg-white'
          }`}
        >
          {/* Browser / Device Top Bar */}
          <div
            className={`flex items-center justify-between border-b px-3 py-1.5 ${
              isWireframe
                ? 'border-blue-200 bg-blue-50/50'
                : 'border-zinc-100 bg-zinc-50/90'
            }`}
          >
            <div className="flex items-center gap-1.5">
              <span className="h-2 w-2 rounded-full bg-zinc-300" />
              <span className="h-2 w-2 rounded-full bg-zinc-300" />
              <span className="h-2 w-2 rounded-full bg-zinc-300" />
            </div>
            <span className="font-mono text-[10px] text-zinc-400 truncate max-w-[140px]">
              {isWireframe ? `${projectId}.wireframe` : `${projectId}.design`}
            </span>
            <span className="font-mono text-[9px] text-zinc-400">
              {isMobile ? '390px' : '1440px'}
            </span>
          </div>

          {/* Artboard Body */}
          <div className="h-[calc(100%-26px)] w-full overflow-hidden">
            {isWireframe ? (
              <WireframeCanvas projectId={projectId} isMobile={isMobile} featured={featured} />
            ) : (
              <HiFiCanvas projectId={projectId} isMobile={isMobile} featured={featured} />
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

function WireframeCanvas({
  projectId,
  isMobile,
  featured,
}: {
  projectId: string;
  isMobile: boolean;
  featured: boolean;
}) {
  return (
    <div className="flex h-full flex-col justify-between p-3 text-blue-600">
      {/* Wireframe Header */}
      <div className="flex items-center justify-between border border-dashed border-blue-300 bg-blue-50/40 px-2.5 py-1.5 rounded">
        <div className="h-2.5 w-14 rounded-xs bg-blue-200" />
        {!isMobile && (
          <div className="flex gap-2">
            <div className="h-2 w-8 rounded-xs bg-blue-100" />
            <div className="h-2 w-8 rounded-xs bg-blue-100" />
            <div className="h-2 w-8 rounded-xs bg-blue-100" />
          </div>
        )}
        <div className="h-3.5 w-12 rounded-xs border border-blue-400 bg-blue-100/70" />
      </div>

      {/* Wireframe Hero / Main Grid */}
      <div
        className={`my-2 grid gap-2 flex-1 ${
          isMobile ? 'grid-cols-1' : 'grid-cols-12'
        }`}
      >
        <div
          className={`flex flex-col justify-between rounded border border-dashed border-blue-300 bg-blue-50/20 p-2.5 ${
            isMobile ? '' : 'col-span-7'
          }`}
        >
          <div className="space-y-1.5">
            <span className="font-mono text-[9px] text-blue-500">
              HERO / {projectId.toUpperCase()}
            </span>
            <div className="h-3 w-4/5 rounded-xs bg-blue-200/80" />
            <div className="h-3 w-3/5 rounded-xs bg-blue-200/60" />
            <div className="h-1.5 w-full rounded-xs bg-blue-100 mt-1" />
            <div className="h-1.5 w-5/6 rounded-xs bg-blue-100" />
          </div>
          <div className="mt-2 flex gap-1.5">
            <div className="h-4 w-16 rounded-xs bg-blue-500/80" />
            <div className="h-4 w-12 rounded-xs border border-blue-300" />
          </div>
        </div>

        {!isMobile && (
          <div className="col-span-5 flex flex-col items-center justify-center rounded border border-dashed border-blue-300 bg-blue-50/30 p-2 relative">
            <svg
              aria-hidden="true"
              className="h-full w-full text-blue-200"
              viewBox="0 0 100 80"
              preserveAspectRatio="none"
            >
              <line x1="0" y1="0" x2="100" y2="80" stroke="currentColor" strokeWidth="1" />
              <line x1="100" y1="0" x2="0" y2="80" stroke="currentColor" strokeWidth="1" />
            </svg>
            <span className="absolute bg-white/90 px-1.5 py-0.5 font-mono text-[9px] text-blue-600 border border-blue-200 rounded-xs">
              MEDIA SLOT
            </span>
          </div>
        )}
      </div>

      {/* Bottom Wireframe Cards */}
      <div className={`grid gap-2 ${isMobile ? 'grid-cols-2' : 'grid-cols-3'}`}>
        {[1, 2, 3].slice(0, isMobile ? 2 : 3).map((n) => (
          <div
            key={n}
            className={`rounded border border-blue-200 bg-blue-50/20 p-2 ${
              featured ? 'space-y-1.5' : 'space-y-1'
            }`}
          >
            <div className="h-2 w-1/2 rounded-xs bg-blue-200" />
            <div className="h-1.5 w-full rounded-xs bg-blue-100" />
          </div>
        ))}
      </div>
    </div>
  );
}

function HiFiCanvas({
  projectId,
  isMobile,
  featured,
}: {
  projectId: string;
  isMobile: boolean;
  featured: boolean;
}) {
  switch (projectId) {
    case 'restro':
      return (
        <div className="flex h-full flex-col justify-between bg-[#1C1917] p-3 text-white">
          <div className="flex items-center justify-between border-b border-stone-800 pb-2">
            <div className="flex items-center gap-1.5">
              <Utensils className="h-3.5 w-3.5 text-amber-400" />
              <span className="font-display text-xs font-semibold tracking-tight">Restro</span>
            </div>
            {!isMobile && (
              <div className="flex gap-3 text-[10px] text-stone-400">
                <span>Menu</span>
                <span>Chef Table</span>
                <span>Reserve</span>
              </div>
            )}
            <span className="rounded bg-amber-500 px-2 py-0.5 text-[10px] font-medium text-stone-950">
              Book Table
            </span>
          </div>

          <div className={`grid gap-3 py-2 ${isMobile ? 'grid-cols-1' : 'grid-cols-12 items-center'}`}>
            <div className={isMobile ? '' : 'col-span-7'}>
              <p className="text-[10px] text-amber-400">Seasonal Tasting · Surat</p>
              <p className={`mt-1 font-display font-semibold leading-tight text-white ${featured ? 'text-base' : 'text-sm'}`}>
                Wood-fired craft &amp; regional hospitality.
              </p>
              <div className="mt-2.5 flex items-center gap-2 text-[10px] text-stone-300">
                <span className="rounded bg-stone-800 px-2 py-1">Tonight · 8:00 PM</span>
                <span className="rounded bg-stone-800 px-2 py-1">4 Guests</span>
              </div>
            </div>
            {!isMobile && (
              <div className="col-span-5 rounded-lg bg-gradient-to-br from-amber-500/25 via-stone-800 to-stone-900 border border-stone-700/80 p-2.5">
                <p className="text-[10px] font-medium text-amber-300">Chef Tasting</p>
                <div className="mt-1.5 space-y-1 text-[10px] text-stone-300">
                  <div className="flex justify-between">
                    <span>Smoked Paneer</span>
                    <span className="font-mono">₹480</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Saffron Risotto</span>
                    <span className="font-mono">₹620</span>
                  </div>
                </div>
              </div>
            )}
          </div>

          <div className="grid grid-cols-3 gap-2 border-t border-stone-800 pt-2 text-[10px] text-stone-400">
            <span>4.9 Guest Rating</span>
            <span>Open 11 AM–11 PM</span>
            <span className="text-right text-amber-400">Reserve Now</span>
          </div>
        </div>
      );

    case 'foodego':
      return (
        <div className="flex h-full flex-col justify-between bg-white p-3">
          <div className="flex items-center justify-between">
            <span className="font-display text-xs font-bold text-red-600">FoodeGo</span>
            <div className="flex items-center gap-1 rounded-md bg-zinc-100 px-2 py-1 text-[10px] text-zinc-600">
              <MapPin className="h-2.5 w-2.5 text-red-500" />
              <span>Althan, Surat</span>
            </div>
          </div>

          <div className="my-2 flex items-center gap-2 rounded-lg border border-zinc-200 bg-zinc-50 px-2.5 py-1.5">
            <Search className="h-3 w-3 text-zinc-400" />
            <span className="text-[10px] text-zinc-400">Search dishes, kitchens, or bowls...</span>
          </div>

          <div className={`grid gap-2 ${isMobile ? 'grid-cols-1' : 'grid-cols-2'}`}>
            <div className="rounded-lg border border-red-100 bg-red-50/50 p-2">
              <div className="flex items-center justify-between text-[10px]">
                <span className="font-semibold text-zinc-900">Spice Route Bowl</span>
                <span className="flex items-center gap-0.5 text-amber-600 font-mono">
                  <Star className="h-2.5 w-2.5 fill-amber-500 text-amber-500" /> 4.8
                </span>
              </div>
              <p className="mt-0.5 text-[10px] text-zinc-500">22 min · Free delivery</p>
              <div className="mt-1.5 flex items-center justify-between">
                <span className="font-mono text-[10px] font-semibold text-zinc-900">₹290</span>
                <span className="rounded bg-red-600 px-2 py-0.5 text-[9px] font-medium text-white">Add</span>
              </div>
            </div>

            {!isMobile && (
              <div className="rounded-lg border border-zinc-200 bg-white p-2">
                <div className="flex items-center justify-between text-[10px]">
                  <span className="font-semibold text-zinc-900">Artisan Sourdough</span>
                  <span className="font-mono text-zinc-600">18 min</span>
                </div>
                <p className="mt-0.5 text-[10px] text-zinc-500">Fresh Bakehouse</p>
                <div className="mt-1.5 flex items-center justify-between">
                  <span className="font-mono text-[10px] font-semibold text-zinc-900">₹340</span>
                  <span className="rounded border border-zinc-300 px-2 py-0.5 text-[9px] font-medium text-zinc-800">Add</span>
                </div>
              </div>
            )}
          </div>

          <div className="flex items-center justify-between rounded-md bg-zinc-900 px-2.5 py-1.5 text-[10px] text-white">
            <span>2 Items · ₹630</span>
            <span className="font-medium text-red-300">Checkout →</span>
          </div>
        </div>
      );

    case 'neocart':
      return (
        <div className="flex h-full flex-col justify-between bg-white p-3">
          <div className="flex items-center justify-between border-b border-zinc-100 pb-2">
            <span className="font-display text-xs font-bold text-zinc-950">Neocart</span>
            <div className="flex items-center gap-2 text-[10px] text-zinc-500">
              {!isMobile && <span>Catalog</span>}
              <span className="flex items-center gap-1 rounded bg-blue-600 px-2 py-0.5 text-white">
                <ShoppingBag className="h-2.5 w-2.5" /> 3
              </span>
            </div>
          </div>

          <div className={`my-2 grid gap-2 flex-1 ${isMobile ? 'grid-cols-1' : 'grid-cols-12'}`}>
            {!isMobile && (
              <div className="col-span-4 rounded-lg bg-zinc-50 border border-zinc-200/80 p-2 space-y-1.5 text-[10px]">
                <p className="font-semibold text-zinc-800">Filters</p>
                <div className="flex justify-between text-zinc-600">
                  <span>Audio</span>
                  <span className="font-mono">24</span>
                </div>
                <div className="flex justify-between text-blue-600 font-medium">
                  <span>Workspace</span>
                  <span className="font-mono">18</span>
                </div>
                <div className="flex justify-between text-zinc-600">
                  <span>Lighting</span>
                  <span className="font-mono">12</span>
                </div>
              </div>
            )}

            <div className={`${isMobile ? '' : 'col-span-8'} grid grid-cols-2 gap-2`}>
              <div className="rounded-lg border border-zinc-200 p-2 flex flex-col justify-between bg-zinc-50/50">
                <div className="h-10 rounded bg-gradient-to-br from-blue-100 to-zinc-100 border border-blue-200/60" />
                <div className="mt-1.5">
                  <p className="text-[10px] font-semibold text-zinc-900 truncate">Studio Desk Lamp</p>
                  <p className="font-mono text-[10px] text-blue-600">₹2,450</p>
                </div>
              </div>
              <div className="rounded-lg border border-zinc-200 p-2 flex flex-col justify-between bg-zinc-50/50">
                <div className="h-10 rounded bg-gradient-to-br from-zinc-200 to-zinc-100 border border-zinc-200" />
                <div className="mt-1.5">
                  <p className="text-[10px] font-semibold text-zinc-900 truncate">Mechanical Pad</p>
                  <p className="font-mono text-[10px] text-zinc-700">₹3,190</p>
                </div>
              </div>
            </div>
          </div>

          <div className="flex items-center justify-between text-[10px] text-zinc-500 border-t border-zinc-100 pt-1.5">
            <span>Free Express Delivery</span>
            <span className="text-blue-600 font-medium">View Bag</span>
          </div>
        </div>
      );

    case 'fashionhub-sass':
      return (
        <div className="flex h-full flex-col justify-between bg-[#F4F4F5] p-3">
          <div className="flex items-center justify-between border-b border-zinc-300/70 pb-2">
            <span className="font-display text-xs font-semibold tracking-tight text-zinc-950">
              Fashionhub SaaS
            </span>
            <div className="flex items-center gap-2 text-[10px]">
              <span className="text-zinc-500">Theme Editor</span>
              <span className="rounded bg-zinc-950 px-2 py-0.5 text-white">Publish</span>
            </div>
          </div>

          <div className={`my-2 grid gap-2.5 flex-1 ${isMobile ? 'grid-cols-1' : 'grid-cols-12'}`}>
            <div className={`${isMobile ? '' : 'col-span-7'} rounded-lg bg-zinc-950 p-3 text-white flex flex-col justify-between`}>
              <span className="text-[10px] text-zinc-400">Autumn Lookbook · Storefront</span>
              <div>
                <p className={`font-display font-semibold leading-tight ${featured ? 'text-base' : 'text-sm'}`}>
                  Tailored Monochrome Collection
                </p>
                <div className="mt-2 flex items-center gap-2 text-[10px]">
                  <span className="bg-white text-zinc-950 px-2 py-0.5 rounded font-medium">Shop Drop</span>
                  <span className="text-zinc-300">16 Pieces</span>
                </div>
              </div>
            </div>

            {!isMobile && (
              <div className="col-span-5 rounded-lg border border-zinc-300 bg-white p-2.5 flex flex-col justify-between">
                <p className="text-[10px] font-semibold text-zinc-900">Variant &amp; Layout</p>
                <div className="space-y-1.5 text-[10px] text-zinc-600">
                  <div className="flex items-center justify-between">
                    <span>Grid Density</span>
                    <span className="font-mono text-zinc-950">3-Col</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span>Palette</span>
                    <span className="flex gap-1">
                      <span className="h-2.5 w-2.5 rounded-full bg-zinc-950" />
                      <span className="h-2.5 w-2.5 rounded-full bg-stone-300" />
                    </span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span>Sizes</span>
                    <span className="font-mono text-zinc-950">S M L XL</span>
                  </div>
                </div>
              </div>
            )}
          </div>

          <div className="flex items-center justify-between text-[10px] text-zinc-600">
            <span>Multi-brand storefront builder</span>
            <span className="font-mono text-zinc-900">Responsive 100%</span>
          </div>
        </div>
      );

    case 'oneshop':
      return (
        <div className="flex h-full flex-col justify-between bg-white p-3">
          <div className="flex items-center justify-between border-b border-zinc-100 pb-2">
            <span className="font-display text-xs font-bold text-teal-800">Oneshop</span>
            <span className="text-[10px] text-zinc-500">All Departments</span>
          </div>

          <div className="my-2 rounded-lg bg-gradient-to-r from-teal-900 to-teal-700 p-2.5 text-white">
            <p className="text-[10px] text-teal-200">Omnichannel Campaign</p>
            <p className="mt-0.5 font-display text-sm font-semibold">Everyday Essentials Curated</p>
          </div>

          <div className="grid grid-cols-3 gap-1.5 text-center text-[10px]">
            {['Home', 'Tech', 'Apparel'].map((cat) => (
              <div key={cat} className="rounded border border-zinc-200 bg-zinc-50 py-1.5 font-medium text-zinc-800">
                {cat}
              </div>
            ))}
          </div>
        </div>
      );

    case 'glossary-go':
      return (
        <div className="flex h-full flex-col justify-between bg-[#EEF2FF]/45 p-3">
          <div className="flex items-center justify-between">
            <span className="font-display text-xs font-bold text-indigo-900">Glossary Go</span>
            <span className="font-mono text-[10px] text-indigo-700">A — Z Index</span>
          </div>

          <div className="my-2 rounded-lg border border-indigo-200/80 bg-white p-2.5">
            <div className="flex items-center justify-between">
              <span className="font-display text-xs font-semibold text-zinc-950">Design System</span>
              <span className="text-[10px] text-indigo-600">UI Architecture</span>
            </div>
            <p className="mt-1 text-[10px] leading-relaxed text-zinc-600">
              A shared language of tokens, components, and usage guidelines aligning design and engineering.
            </p>
          </div>

          <div className="flex items-center justify-between text-[10px] text-zinc-500">
            <span>240+ Verified Terms</span>
            <span className="text-indigo-700 font-medium">Read Entry →</span>
          </div>
        </div>
      );

    case 'storemart':
      return (
        <div className="flex h-full flex-col justify-between bg-white p-3">
          <div className="flex items-center justify-between border-b border-zinc-100 pb-2">
            <span className="font-display text-xs font-bold text-emerald-700">Storemart</span>
            <span className="text-[10px] text-emerald-700 font-medium">Express Slot · 4 PM</span>
          </div>

          <div className="my-2 grid grid-cols-2 gap-2">
            <div className="rounded-lg border border-emerald-200/70 bg-emerald-50/40 p-2">
              <p className="text-[10px] font-semibold text-zinc-900">Organic Produce</p>
              <p className="mt-0.5 font-mono text-[10px] text-emerald-700">₹120 / kg</p>
              <div className="mt-1.5 inline-flex items-center gap-2 rounded bg-white border border-emerald-200 px-1.5 py-0.5 text-[10px] font-mono">
                <span>−</span>
                <span>2</span>
                <span>+</span>
              </div>
            </div>
            <div className="rounded-lg border border-zinc-200 bg-zinc-50 p-2">
              <p className="text-[10px] font-semibold text-zinc-900">Dairy &amp; Bakery</p>
              <p className="mt-0.5 font-mono text-[10px] text-zinc-700">₹85 / pack</p>
              <div className="mt-1.5 inline-flex items-center rounded bg-emerald-700 px-2 py-0.5 text-[9px] text-white">
                + Add
              </div>
            </div>
          </div>

          <div className="flex items-center justify-between text-[10px] text-zinc-600 border-t border-zinc-100 pt-1.5">
            <span>Weekly Basket</span>
            <span className="font-mono font-semibold text-zinc-900">₹1,140</span>
          </div>
        </div>
      );

    case 'bookingdo':
    default:
      return (
        <div className="flex h-full flex-col justify-between bg-white p-3">
          <div className="flex items-center justify-between border-b border-zinc-100 pb-2">
            <span className="font-display text-xs font-bold text-sky-700">BookingDo</span>
            <span className="flex items-center gap-1 text-[10px] text-zinc-500">
              <Calendar className="h-3 w-3 text-sky-600" /> Dec 2026
            </span>
          </div>

          <div className="my-2 rounded-lg border border-sky-100 bg-sky-50/50 p-2">
            <p className="text-[10px] font-semibold text-zinc-900">Select Appointment Slot</p>
            <div className="mt-1.5 grid grid-cols-3 gap-1.5 font-mono text-[10px]">
              <span className="rounded border border-zinc-200 bg-white py-1 text-center text-zinc-600">
                10:00
              </span>
              <span className="rounded bg-sky-600 py-1 text-center font-medium text-white">
                11:30
              </span>
              <span className="rounded border border-zinc-200 bg-white py-1 text-center text-zinc-600">
                14:00
              </span>
            </div>
          </div>

          <div className="flex items-center justify-between text-[10px] text-zinc-600">
            <span className="flex items-center gap-1">
              <Clock className="h-3 w-3 text-sky-600" /> 45 min session
            </span>
            <span className="rounded bg-zinc-950 px-2 py-0.5 text-white">Confirm</span>
          </div>
        </div>
      );
  }
}

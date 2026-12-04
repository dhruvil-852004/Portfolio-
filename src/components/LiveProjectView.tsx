import {
  ArrowLeft,
  Calendar,
  Check,
  Clock,
  Copy,
  FileText,
  MapPin,
  Minus,
  Monitor,
  Plus,
  Search,
  ShoppingBag,
  Smartphone,
  Star,
  Utensils,
} from 'lucide-react';
import { useEffect, useState, type FormEvent } from 'react';
import { type ProjectItem } from '../data/portfolioData';

interface LiveProjectViewProps {
  project: ProjectItem;
  onExit: () => void;
  onOpenCaseStudy: (project: ProjectItem) => void;
}

export function LiveProjectView({
  project,
  onExit,
  onOpenCaseStudy,
}: LiveProjectViewProps) {
  const [viewport, setViewport] = useState<'desktop' | 'mobile'>('desktop');
  const [copiedUrl, setCopiedUrl] = useState(false);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onExit();
      }
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [onExit]);

  const copyLiveLink = async () => {
    try {
      const shareUrl = `${window.location.origin}${window.location.pathname}#live/${project.id}`;
      await navigator.clipboard.writeText(shareUrl);
      setCopiedUrl(true);
      setTimeout(() => setCopiedUrl(false), 2000);
    } catch {
      // Ignore gracefully if clipboard blocked
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex flex-col bg-zinc-100">
      {/* Studio Browser Header */}
      <header className="flex flex-wrap items-center justify-between gap-4 border-b border-zinc-200 bg-white px-4 py-3 lg:px-6">
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={onExit}
            className="inline-flex min-h-[38px] items-center gap-1.5 rounded-lg border border-zinc-200 bg-zinc-50 px-3 py-1.5 text-xs font-medium text-zinc-800 transition-colors hover:bg-zinc-100 whitespace-nowrap"
          >
            <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Back to Portfolio</span>
          </button>
          <span className="hidden sm:inline text-sm font-semibold text-zinc-950 whitespace-nowrap">
            {project.title}
          </span>
        </div>

        {/* Simulated Live URL Bar */}
        <div className="hidden md:flex items-center gap-2 rounded-lg border border-zinc-200 bg-zinc-50 px-3 py-1.5 text-xs text-zinc-600">
          <span className="font-mono text-zinc-700">
            https://{project.id}.dhruvildesai.design
          </span>
          <button
            type="button"
            onClick={copyLiveLink}
            aria-label="Copy live project link"
            className="inline-flex items-center gap-1 rounded px-1.5 py-0.5 text-[11px] font-medium text-zinc-600 hover:bg-zinc-200/70 hover:text-zinc-950"
          >
            {copiedUrl ? (
              <>
                <Check className="h-3 w-3 text-emerald-600" aria-hidden="true" />
                <span>Copied</span>
              </>
            ) : (
              <>
                <Copy className="h-3 w-3" aria-hidden="true" />
                <span>Share</span>
              </>
            )}
          </button>
        </div>

        {/* Controls */}
        <div className="flex items-center gap-2.5">
          <div
            role="group"
            aria-label="Live preview viewport"
            className="inline-flex items-center rounded-lg border border-zinc-200 bg-zinc-100 p-1"
          >
            <button
              type="button"
              onClick={() => setViewport('desktop')}
              className={`inline-flex items-center gap-1.5 rounded-md px-2.5 py-1 text-xs font-medium transition-colors whitespace-nowrap ${
                viewport === 'desktop'
                  ? 'bg-white text-zinc-950 shadow-xs'
                  : 'text-zinc-600 hover:text-zinc-950'
              }`}
            >
              <Monitor className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Desktop</span>
            </button>
            <button
              type="button"
              onClick={() => setViewport('mobile')}
              className={`inline-flex items-center gap-1.5 rounded-md px-2.5 py-1 text-xs font-medium transition-colors whitespace-nowrap ${
                viewport === 'mobile'
                  ? 'bg-white text-zinc-950 shadow-xs'
                  : 'text-zinc-600 hover:text-zinc-950'
              }`}
            >
              <Smartphone className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Mobile</span>
            </button>
          </div>

          <button
            type="button"
            onClick={() => onOpenCaseStudy(project)}
            className="inline-flex min-h-[38px] items-center gap-1.5 rounded-lg bg-[#2563EB] px-3.5 py-1.5 text-xs font-medium text-white transition-colors hover:bg-[#1D4ED8] whitespace-nowrap"
          >
            <FileText className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Case Study</span>
          </button>
        </div>
      </header>

      {/* Interactive Live Site Stage */}
      <div className="flex-1 overflow-y-auto p-0 sm:p-4 lg:p-6 flex justify-center">
        <div
          className={`w-full overflow-y-auto bg-white transition-all duration-200 ${
            viewport === 'mobile'
              ? 'max-w-[390px] rounded-2xl border-4 border-zinc-900 shadow-2xl my-auto min-h-[680px] max-h-[820px]'
              : 'max-w-[1280px] rounded-xl border border-zinc-200 shadow-lg'
          }`}
        >
          <LiveSiteContent project={project} isMobile={viewport === 'mobile'} />
        </div>
      </div>
    </div>
  );
}

function LiveSiteContent({
  project,
  isMobile,
}: {
  project: ProjectItem;
  isMobile: boolean;
}) {
  switch (project.id) {
    case 'restro':
      return <LiveRestro project={project} isMobile={isMobile} />;
    case 'foodego':
      return <LiveFoodeGo project={project} isMobile={isMobile} />;
    case 'neocart':
      return <LiveNeocart project={project} isMobile={isMobile} />;
    case 'fashionhub-sass':
      return <LiveFashionhub project={project} isMobile={isMobile} />;
    case 'oneshop':
      return <LiveOneshop project={project} isMobile={isMobile} />;
    case 'glossary-go':
      return <LiveGlossaryGo isMobile={isMobile} />;
    case 'storemart':
      return <LiveStoremart isMobile={isMobile} />;
    case 'bookingdo':
    default:
      return <LiveBookingDo project={project} isMobile={isMobile} />;
  }
}

/* 1. RESTRO LIVE SITE */
function LiveRestro({ project, isMobile }: { project: ProjectItem; isMobile: boolean }) {
  const [menuTab, setMenuTab] = useState<'Starters' | 'Mains' | 'Desserts'>('Mains');
  const [guests, setGuests] = useState('4 Guests');
  const [slot, setSlot] = useState('8:00 PM');
  const [booked, setBooked] = useState(false);

  const dishes = {
    Starters: [
      { name: 'Charred Burrata & Heirloom Tomato', price: '₹420', note: 'Basil oil · sourdough crisp' },
      { name: 'Smoked Cottage Cheese Skewers', price: '₹390', note: 'Wood-fired glaze · mint emulsion' },
    ],
    Mains: [
      { name: 'Saffron Wild Mushroom Risotto', price: '₹620', note: 'Aged parmesan · truffle butter' },
      { name: 'Wood-Fired Herb Paneer Steak', price: '₹540', note: 'Roasted garlic mash · pepper jus' },
    ],
    Desserts: [
      { name: 'Warm Dark Chocolate Tart', price: '₹340', note: 'Sea salt · vanilla bean gelato' },
      { name: 'Roasted Pistachio Panna Cotta', price: '₹310', note: 'Saffron syrup · pistachio crumble' },
    ],
  };

  const handleBook = (e: FormEvent) => {
    e.preventDefault();
    setBooked(true);
  };

  return (
    <div className="min-h-full bg-[#181512] text-stone-100">
      <nav className="flex items-center justify-between border-b border-stone-800 px-6 py-4">
        <div className="flex items-center gap-2">
          <Utensils className="h-4 w-4 text-amber-400" />
          <span className="font-display text-lg font-semibold">Restro</span>
        </div>
        {!isMobile && (
          <div className="flex gap-6 text-xs text-stone-300">
            <a href="#restro-menu" className="hover:text-amber-400">Menu</a>
            <a href="#restro-reserve" className="hover:text-amber-400">Reservations</a>
          </div>
        )}
        <a
          href="#restro-reserve"
          className="rounded-md bg-amber-500 px-3.5 py-2 text-xs font-semibold text-stone-950 hover:bg-amber-400"
        >
          Book a Table
        </a>
      </nav>

      {/* Hero with Real Image */}
      <div className="relative h-[320px] w-full overflow-hidden">
        {project.imagePath && (
          <img
            src={project.imagePath}
            alt="Restro restaurant table setting"
            referrerPolicy="no-referrer"
            className="h-full w-full object-cover"
          />
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-[#181512] via-[#181512]/55 to-transparent" />
        <div className="absolute inset-x-0 bottom-0 p-6 lg:p-10">
          <p className="text-xs font-medium text-amber-400">Seasonal Kitchen · Surat</p>
          <h1 className="mt-1 font-display text-3xl font-semibold text-white">
            Wood-fired dining &amp; crafted seasonal plates.
          </h1>
        </div>
      </div>

      <div className={`grid gap-8 p-6 lg:p-10 ${isMobile ? 'grid-cols-1' : 'grid-cols-12'}`}>
        {/* Interactive Menu */}
        <div id="restro-menu" className={isMobile ? '' : 'col-span-7'}>
          <div className="flex items-center justify-between border-b border-stone-800 pb-3">
            <h2 className="font-display text-xl font-semibold">Seasonal Menu</h2>
            <div className="flex gap-1 rounded-lg bg-stone-900 p-1">
              {(['Starters', 'Mains', 'Desserts'] as const).map((tab) => (
                <button
                  key={tab}
                  type="button"
                  onClick={() => setMenuTab(tab)}
                  className={`rounded-md px-2.5 py-1 text-xs font-medium transition-colors ${
                    menuTab === tab ? 'bg-amber-500 text-stone-950' : 'text-stone-400 hover:text-white'
                  }`}
                >
                  {tab}
                </button>
              ))}
            </div>
          </div>
          <div className="mt-4 divide-y divide-stone-800">
            {dishes[menuTab].map((item) => (
              <div key={item.name} className="flex items-start justify-between gap-4 py-4">
                <div>
                  <h3 className="text-sm font-semibold text-white">{item.name}</h3>
                  <p className="mt-1 text-xs text-stone-400">{item.note}</p>
                </div>
                <span className="font-mono text-sm font-medium text-amber-400 tabular-nums">
                  {item.price}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Interactive Table Reservation */}
        <div
          id="restro-reserve"
          className={`rounded-xl border border-stone-800 bg-stone-900/70 p-5 ${
            isMobile ? '' : 'col-span-5'
          }`}
        >
          <h2 className="font-display text-lg font-semibold text-white">Reserve a Table</h2>
          {booked ? (
            <div className="mt-4 rounded-lg border border-amber-500/40 bg-amber-500/10 p-4">
              <p className="text-sm font-semibold text-amber-300">Table Reserved</p>
              <p className="mt-1 text-xs text-stone-300">
                Confirmed for {guests} tonight at {slot}.
              </p>
              <button
                type="button"
                onClick={() => setBooked(false)}
                className="mt-3 text-xs font-medium text-amber-400 underline"
              >
                Modify Reservation
              </button>
            </div>
          ) : (
            <form onSubmit={handleBook} className="mt-4 space-y-4">
              <div>
                <label className="block text-xs text-stone-400">Party Size</label>
                <div className="mt-1.5 grid grid-cols-3 gap-2">
                  {['2 Guests', '4 Guests', '6 Guests'].map((g) => (
                    <button
                      key={g}
                      type="button"
                      onClick={() => setGuests(g)}
                      className={`rounded-md border py-2 text-xs font-medium ${
                        guests === g
                          ? 'border-amber-500 bg-amber-500/15 text-amber-300'
                          : 'border-stone-700 text-stone-300'
                      }`}
                    >
                      {g}
                    </button>
                  ))}
                </div>
              </div>
              <div>
                <label className="block text-xs text-stone-400">Evening Seating</label>
                <div className="mt-1.5 grid grid-cols-3 gap-2">
                  {['7:00 PM', '8:00 PM', '9:15 PM'].map((t) => (
                    <button
                      key={t}
                      type="button"
                      onClick={() => setSlot(t)}
                      className={`rounded-md border py-2 font-mono text-xs ${
                        slot === t
                          ? 'border-amber-500 bg-amber-500/15 text-amber-300'
                          : 'border-stone-700 text-stone-300'
                      }`}
                    >
                      {t}
                    </button>
                  ))}
                </div>
              </div>
              <button
                type="submit"
                className="w-full rounded-lg bg-amber-500 py-2.5 text-xs font-semibold text-stone-950 hover:bg-amber-400"
              >
                Confirm Reservation
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}

/* 2. FOODEGO LIVE SITE */
function LiveFoodeGo({ project, isMobile }: { project: ProjectItem; isMobile: boolean }) {
  const [query, setQuery] = useState('');
  const [cart, setCart] = useState<Record<string, number>>({ 'Spice Route Bowl': 1 });
  const [ordered, setOrdered] = useState(false);

  const items = [
    { name: 'Spice Route Bowl', kitchen: 'Green Pantry', eta: '22 min', rating: '4.8', price: 290 },
    { name: 'Artisan Sourdough Club', kitchen: 'Fresh Bakehouse', eta: '18 min', rating: '4.9', price: 340 },
    { name: 'Roasted Quinoa Salad', kitchen: 'Harvest Kitchen', eta: '25 min', rating: '4.7', price: 260 },
    { name: 'Smoky Paneer Wrap', kitchen: 'Urban Grill', eta: '20 min', rating: '4.8', price: 230 },
  ].filter((d) => d.name.toLowerCase().includes(query.toLowerCase()));

  const updateQty = (name: string, delta: number) => {
    setOrdered(false);
    setCart((prev) => {
      const next = Math.max(0, (prev[name] || 0) + delta);
      const copy = { ...prev };
      if (next === 0) delete copy[name];
      else copy[name] = next;
      return copy;
    });
  };

  const priceMap: Record<string, number> = {
    'Spice Route Bowl': 290,
    'Artisan Sourdough Club': 340,
    'Roasted Quinoa Salad': 260,
    'Smoky Paneer Wrap': 230,
  };

  const totalCount = Object.values(cart).reduce((a, b) => a + b, 0);
  const totalAmount = Object.entries(cart).reduce(
    (sum, [name, qty]) => sum + (priceMap[name] || 0) * qty,
    0
  );

  return (
    <div className="min-h-full bg-white text-zinc-950">
      <nav className="flex items-center justify-between border-b border-zinc-200 px-6 py-4">
        <span className="font-display text-lg font-bold text-red-600">FoodeGo</span>
        <div className="flex items-center gap-2 text-xs text-zinc-600">
          <MapPin className="h-3.5 w-3.5 text-red-600" />
          <span>Althan, Surat</span>
        </div>
        <span className="rounded-lg bg-red-600 px-3 py-1.5 text-xs font-medium text-white tabular-nums">
          Bag ({totalCount})
        </span>
      </nav>

      <div className="relative h-[220px] w-full overflow-hidden">
        {project.imagePath && (
          <img
            src={project.imagePath}
            alt="FoodeGo fresh bowls and artisan sandwiches"
            referrerPolicy="no-referrer"
            className="h-full w-full object-cover"
          />
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/35 to-transparent" />
        <div className="absolute inset-x-0 bottom-0 p-6 text-white">
          <h1 className="font-display text-2xl font-semibold">Fresh neighborhood kitchens, delivered hot.</h1>
        </div>
      </div>

      <div className={`grid gap-6 p-6 ${isMobile ? 'grid-cols-1' : 'grid-cols-12'}`}>
        <div className={isMobile ? '' : 'col-span-8'}>
          <div className="flex items-center gap-2 rounded-lg border border-zinc-200 bg-zinc-50 px-3 py-2">
            <Search className="h-4 w-4 text-zinc-400" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search bowls, sandwiches, wraps..."
              className="w-full bg-transparent text-sm text-zinc-900 placeholder:text-zinc-400 focus:outline-none"
            />
          </div>

          <div className={`mt-4 grid gap-4 ${isMobile ? 'grid-cols-1' : 'grid-cols-2'}`}>
            {items.map((dish) => {
              const qty = cart[dish.name] || 0;
              return (
                <div
                  key={dish.name}
                  className="flex flex-col justify-between rounded-xl border border-zinc-200 p-4"
                >
                  <div>
                    <div className="flex items-center justify-between text-xs">
                      <span className="text-zinc-500">{dish.kitchen}</span>
                      <span className="flex items-center gap-1 font-mono text-amber-600">
                        <Star className="h-3 w-3 fill-amber-500 text-amber-500" /> {dish.rating}
                      </span>
                    </div>
                    <h3 className="mt-1 font-display text-base font-semibold">{dish.name}</h3>
                    <p className="mt-0.5 text-xs text-zinc-500">{dish.eta} · Free delivery</p>
                  </div>
                  <div className="mt-4 flex items-center justify-between">
                    <span className="font-mono text-sm font-semibold tabular-nums">₹{dish.price}</span>
                    {qty === 0 ? (
                      <button
                        type="button"
                        onClick={() => updateQty(dish.name, 1)}
                        className="rounded-md bg-red-600 px-3 py-1.5 text-xs font-medium text-white hover:bg-red-700"
                      >
                        + Add
                      </button>
                    ) : (
                      <div className="inline-flex items-center gap-2 rounded-md border border-red-200 bg-red-50 px-2 py-1 text-xs font-mono">
                        <button type="button" onClick={() => updateQty(dish.name, -1)} aria-label="Decrease">
                          <Minus className="h-3 w-3 text-red-700" />
                        </button>
                        <span className="font-semibold text-red-900 tabular-nums">{qty}</span>
                        <button type="button" onClick={() => updateQty(dish.name, 1)} aria-label="Increase">
                          <Plus className="h-3 w-3 text-red-700" />
                        </button>
                      </div>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        <div className={`rounded-xl border border-zinc-200 bg-zinc-50 p-5 h-fit ${isMobile ? '' : 'col-span-4'}`}>
          <h2 className="font-display text-base font-semibold">Your Order</h2>
          {ordered ? (
            <div className="mt-3 rounded-lg border border-emerald-200 bg-emerald-50 p-3 text-xs text-emerald-900">
              Order placed! Estimated arrival in 22 minutes.
            </div>
          ) : totalCount === 0 ? (
            <p className="mt-3 text-xs text-zinc-500">Add a dish from the menu to start ordering.</p>
          ) : (
            <div className="mt-3 space-y-3">
              {Object.entries(cart).map(([name, qty]) => (
                <div key={name} className="flex justify-between text-xs">
                  <span>{qty}× {name}</span>
                  <span className="font-mono tabular-nums">₹{(priceMap[name] || 0) * qty}</span>
                </div>
              ))}
              <div className="flex justify-between border-t border-zinc-200 pt-3 text-sm font-semibold">
                <span>Total</span>
                <span className="font-mono tabular-nums">₹{totalAmount}</span>
              </div>
              <button
                type="button"
                onClick={() => setOrdered(true)}
                className="w-full rounded-lg bg-zinc-950 py-2.5 text-xs font-medium text-white hover:bg-zinc-800"
              >
                Place Order
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

/* 3. NEOCART LIVE SITE */
function LiveNeocart({ project, isMobile }: { project: ProjectItem; isMobile: boolean }) {
  const [category, setCategory] = useState<'All' | 'Lighting' | 'Audio' | 'Workspace'>('All');
  const [bag, setBag] = useState<string[]>(['Studio Desk Lamp']);

  const products = [
    { name: 'Studio Desk Lamp', cat: 'Lighting', price: '₹2,450' },
    { name: 'Acoustic Studio Headphones', cat: 'Audio', price: '₹4,890' },
    { name: 'Walnut Pen Tray', cat: 'Workspace', price: '₹1,150' },
    { name: 'Linen Hardcover Notebook', cat: 'Workspace', price: '₹690' },
  ].filter((p) => category === 'All' || p.cat === category);

  return (
    <div className="min-h-full bg-white text-zinc-950">
      <nav className="flex items-center justify-between border-b border-zinc-200 px-6 py-4">
        <span className="font-display text-lg font-bold">Neocart</span>
        <div className="flex items-center gap-2 rounded-lg bg-blue-600 px-3 py-1.5 text-xs font-medium text-white">
          <ShoppingBag className="h-3.5 w-3.5" />
          <span className="tabular-nums">Cart ({bag.length})</span>
        </div>
      </nav>

      <div className={`grid gap-6 p-6 items-center border-b border-zinc-200 bg-zinc-50 ${isMobile ? 'grid-cols-1' : 'grid-cols-12'}`}>
        <div className={isMobile ? '' : 'col-span-6'}>
          <p className="text-xs font-medium text-blue-600">Curated Workspace Hardware</p>
          <h1 className="mt-2 font-display text-2xl font-semibold">
            Minimalist tools engineered for quiet daily focus.
          </h1>
        </div>
        <div className={`${isMobile ? 'h-44' : 'col-span-6 h-56'} overflow-hidden rounded-xl border border-zinc-200`}>
          {project.imagePath && (
            <img
              src={project.imagePath}
              alt="Neocart minimalist desk lamp and studio headphones"
              referrerPolicy="no-referrer"
              className="h-full w-full object-cover"
            />
          )}
        </div>
      </div>

      <div className="p-6">
        <div className="flex flex-wrap gap-2">
          {(['All', 'Lighting', 'Audio', 'Workspace'] as const).map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setCategory(cat)}
              className={`rounded-md px-3 py-1.5 text-xs font-medium ${
                category === cat ? 'bg-zinc-950 text-white' : 'bg-zinc-100 text-zinc-700 hover:bg-zinc-200'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className={`mt-5 grid gap-4 ${isMobile ? 'grid-cols-1' : 'grid-cols-2 lg:grid-cols-4'}`}>
          {products.map((item) => {
            const inBag = bag.includes(item.name);
            return (
              <div key={item.name} className="flex flex-col justify-between rounded-xl border border-zinc-200 p-4">
                <div>
                  <span className="text-[11px] text-zinc-500">{item.cat}</span>
                  <h3 className="mt-1 font-display text-sm font-semibold">{item.name}</h3>
                </div>
                <div className="mt-4 flex items-center justify-between">
                  <span className="font-mono text-sm font-semibold text-blue-600">{item.price}</span>
                  <button
                    type="button"
                    onClick={() =>
                      setBag((prev) =>
                        inBag ? prev.filter((x) => x !== item.name) : [...prev, item.name]
                      )
                    }
                    className={`rounded-md px-2.5 py-1.5 text-xs font-medium ${
                      inBag ? 'bg-zinc-100 text-zinc-900' : 'bg-blue-600 text-white hover:bg-blue-700'
                    }`}
                  >
                    {inBag ? 'Added ✓' : 'Add to Cart'}
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

/* 4. FASHIONHUB SASS LIVE SITE */
function LiveFashionhub({ project, isMobile }: { project: ProjectItem; isMobile: boolean }) {
  const [selectedSize, setSelectedSize] = useState('M');
  const [selectedColor, setSelectedColor] = useState('Charcoal Wool');
  const [added, setAdded] = useState(false);

  return (
    <div className="min-h-full bg-[#F4F4F5] text-zinc-950">
      <nav className="flex items-center justify-between border-b border-zinc-300 bg-white px-6 py-4">
        <span className="font-display text-lg font-semibold tracking-tight">Fashionhub</span>
        <span className="text-xs text-zinc-600">Autumn Editorial Lookbook</span>
      </nav>

      <div className={`grid gap-8 p-6 lg:p-10 ${isMobile ? 'grid-cols-1' : 'grid-cols-12 items-center'}`}>
        <div className={`${isMobile ? 'h-64' : 'col-span-6 h-[380px]'} overflow-hidden rounded-xl border border-zinc-300 bg-white`}>
          {project.imagePath && (
            <img
              src={project.imagePath}
              alt="Fashionhub monochrome tailored coat editorial"
              referrerPolicy="no-referrer"
              className="h-full w-full object-cover object-top"
            />
          )}
        </div>

        <div className={`${isMobile ? '' : 'col-span-6'} rounded-xl border border-zinc-300 bg-white p-6 space-y-5`}>
          <div>
            <p className="text-xs text-zinc-500">Tailored Outerwear · Limited Drop</p>
            <h1 className="mt-1 font-display text-2xl font-semibold">
              Architectural Wool Overcoat
            </h1>
            <p className="mt-2 font-mono text-lg font-semibold">₹7,850</p>
          </div>

          <div>
            <p className="text-xs font-semibold text-zinc-800">Finish: {selectedColor}</p>
            <div className="mt-2 flex gap-2">
              {[
                { name: 'Charcoal Wool', cls: 'bg-zinc-700' },
                { name: 'Obsidian Black', cls: 'bg-zinc-950' },
                { name: 'Warm Stone', cls: 'bg-stone-400' },
              ].map((c) => (
                <button
                  key={c.name}
                  type="button"
                  onClick={() => {
                    setSelectedColor(c.name);
                    setAdded(false);
                  }}
                  aria-label={c.name}
                  className={`h-7 w-7 rounded-full border-2 ${c.cls} ${
                    selectedColor === c.name ? 'border-blue-600 ring-2 ring-blue-200' : 'border-white'
                  }`}
                />
              ))}
            </div>
          </div>

          <div>
            <p className="text-xs font-semibold text-zinc-800">Select Size</p>
            <div className="mt-2 grid grid-cols-4 gap-2">
              {['S', 'M', 'L', 'XL'].map((s) => (
                <button
                  key={s}
                  type="button"
                  onClick={() => {
                    setSelectedSize(s);
                    setAdded(false);
                  }}
                  className={`rounded-md border py-2 text-xs font-semibold ${
                    selectedSize === s
                      ? 'border-zinc-950 bg-zinc-950 text-white'
                      : 'border-zinc-200 bg-white text-zinc-800'
                  }`}
                >
                  {s}
                </button>
              ))}
            </div>
          </div>

          <button
            type="button"
            onClick={() => setAdded(true)}
            className="w-full rounded-lg bg-zinc-950 py-3 text-xs font-semibold text-white hover:bg-zinc-800"
          >
            {added ? `Added (${selectedSize} · ${selectedColor}) ✓` : 'Add to Lookbook Bag'}
          </button>
        </div>
      </div>
    </div>
  );
}

/* 5. ONESHOP LIVE SITE */
function LiveOneshop({ project, isMobile }: { project: ProjectItem; isMobile: boolean }) {
  const [dept, setDept] = useState<'All' | 'Homeware' | 'Audio' | 'Carry'>('All');
  const [bagCount, setBagCount] = useState(1);

  const catalog = [
    { name: 'Stoneware Mug & Plate Set', dept: 'Homeware', price: '₹1,490' },
    { name: 'Portable Fabric Wireless Speaker', dept: 'Audio', price: '₹5,200' },
    { name: 'Full-Grain Leather Folio', dept: 'Carry', price: '₹2,100' },
    { name: 'Brass Key Loop & Zip Pouch', dept: 'Carry', price: '₹1,350' },
  ].filter((c) => dept === 'All' || c.dept === dept);

  return (
    <div className="min-h-full bg-white text-zinc-950">
      <nav className="flex items-center justify-between border-b border-zinc-200 px-6 py-4">
        <span className="font-display text-lg font-bold text-teal-800">Oneshop</span>
        <span className="rounded-md bg-teal-800 px-3 py-1.5 text-xs font-medium text-white tabular-nums">
          Bag ({bagCount})
        </span>
      </nav>

      <div className="relative h-[240px] w-full overflow-hidden">
        {project.imagePath && (
          <img
            src={project.imagePath}
            alt="Oneshop lifestyle retail flatlay"
            referrerPolicy="no-referrer"
            className="h-full w-full object-cover"
          />
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/30 to-transparent" />
        <div className="absolute inset-x-0 bottom-0 p-6 text-white">
          <p className="text-xs text-teal-200">Omnichannel Retail</p>
          <h1 className="mt-1 font-display text-2xl font-semibold">Everyday objects crafted to last.</h1>
        </div>
      </div>

      <div className="p-6">
        <div className="flex flex-wrap gap-2">
          {(['All', 'Homeware', 'Audio', 'Carry'] as const).map((d) => (
            <button
              key={d}
              type="button"
              onClick={() => setDept(d)}
              className={`rounded-md px-3 py-1.5 text-xs font-medium ${
                dept === d ? 'bg-teal-800 text-white' : 'bg-zinc-100 text-zinc-700'
              }`}
            >
              {d}
            </button>
          ))}
        </div>

        <div className={`mt-5 grid gap-4 ${isMobile ? 'grid-cols-1' : 'grid-cols-2 lg:grid-cols-4'}`}>
          {catalog.map((item) => (
            <div key={item.name} className="flex flex-col justify-between rounded-xl border border-zinc-200 p-4">
              <div>
                <span className="text-[11px] text-teal-700">{item.dept}</span>
                <h3 className="mt-1 font-display text-sm font-semibold">{item.name}</h3>
              </div>
              <div className="mt-4 flex items-center justify-between">
                <span className="font-mono text-sm font-semibold">{item.price}</span>
                <button
                  type="button"
                  onClick={() => setBagCount((c) => c + 1)}
                  className="rounded-md border border-teal-800 px-2.5 py-1 text-xs font-medium text-teal-800 hover:bg-teal-50"
                >
                  + Add
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

/* 6. GLOSSARY GO LIVE SITE */
function LiveGlossaryGo({ isMobile }: { isMobile: boolean }) {
  const [search, setSearch] = useState('');
  const [selectedLetter, setSelectedLetter] = useState<'All' | 'D' | 'G' | 'R' | 'W'>('All');

  const terms = [
    {
      term: 'Design System',
      letter: 'D',
      tag: 'UI Architecture',
      def: 'A unified library of visual tokens, typography rules, and reusable components shared across design and code.',
    },
    {
      term: 'Grid Hierarchy',
      letter: 'G',
      tag: 'Layout Systems',
      def: 'Structured column and baseline rhythm guiding visual scan order across desktop, tablet, and mobile screens.',
    },
    {
      term: 'Responsive Breakpoints',
      letter: 'R',
      tag: 'Front-End',
      def: 'Viewport thresholds where layout grids adapt fluidly so typography and controls remain legible on any device.',
    },
    {
      term: 'Wireframe Prototype',
      letter: 'W',
      tag: 'UX Process',
      def: 'Low-fidelity blueprint verifying user flows and content structure prior to high-fidelity visual polish.',
    },
  ].filter(
    (t) =>
      (selectedLetter === 'All' || t.letter === selectedLetter) &&
      (t.term.toLowerCase().includes(search.toLowerCase()) ||
        t.def.toLowerCase().includes(search.toLowerCase()))
  );

  return (
    <div className="min-h-full bg-[#F8FAFC] text-zinc-950">
      <nav className="flex items-center justify-between border-b border-zinc-200 bg-white px-6 py-4">
        <span className="font-display text-lg font-bold text-indigo-900">Glossary Go</span>
        <span className="font-mono text-xs text-indigo-700">Design &amp; Dev Reference</span>
      </nav>

      <div className="mx-auto max-w-3xl p-6 lg:p-10">
        <h1 className="font-display text-2xl font-semibold text-zinc-950">
          Search verified design &amp; engineering terminology
        </h1>
        <div className="mt-4 flex items-center gap-2 rounded-lg border border-zinc-300 bg-white px-3.5 py-2.5">
          <Search className="h-4 w-4 text-zinc-400" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search terms like Design System, Grid, Wireframe..."
            className="w-full text-sm focus:outline-none"
          />
        </div>

        <div className="mt-4 flex flex-wrap gap-2">
          {(['All', 'D', 'G', 'R', 'W'] as const).map((ltr) => (
            <button
              key={ltr}
              type="button"
              onClick={() => setSelectedLetter(ltr)}
              className={`rounded-md px-3 py-1 font-mono text-xs font-medium ${
                selectedLetter === ltr
                  ? 'bg-indigo-700 text-white'
                  : 'border border-zinc-200 bg-white text-zinc-700'
              }`}
            >
              {ltr}
            </button>
          ))}
        </div>

        <div className={`mt-6 grid gap-4 ${isMobile ? 'grid-cols-1' : 'grid-cols-2'}`}>
          {terms.map((item) => (
            <div key={item.term} className="rounded-xl border border-zinc-200 bg-white p-5">
              <span className="text-xs font-medium text-indigo-700">{item.tag}</span>
              <h2 className="mt-1 font-display text-lg font-semibold">{item.term}</h2>
              <p className="mt-2 text-sm leading-relaxed text-zinc-600">{item.def}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

/* 7. STOREMART LIVE SITE */
function LiveStoremart({ isMobile }: { isMobile: boolean }) {
  const [aisle, setAisle] = useState<'All' | 'Produce' | 'Dairy' | 'Pantry'>('All');
  const [slot, setSlot] = useState('Today 4–6 PM');
  const [basket, setBasket] = useState<Record<string, number>>({ 'Organic Avocado Pack': 2 });

  const groceries = [
    { name: 'Organic Avocado Pack', aisle: 'Produce', unit: '2 pcs', price: 180 },
    { name: 'Farm Fresh A2 Milk', aisle: 'Dairy', unit: '1 L', price: 95 },
    { name: 'Artisan Multigrain Loaf', aisle: 'Dairy', unit: '400 g', price: 85 },
    { name: 'Cold-Pressed Olive Oil', aisle: 'Pantry', unit: '500 ml', price: 640 },
  ].filter((g) => aisle === 'All' || g.aisle === aisle);

  const adjust = (name: string, d: number) => {
    setBasket((prev) => {
      const next = Math.max(0, (prev[name] || 0) + d);
      const copy = { ...prev };
      if (next === 0) delete copy[name];
      else copy[name] = next;
      return copy;
    });
  };

  const priceLookup: Record<string, number> = {
    'Organic Avocado Pack': 180,
    'Farm Fresh A2 Milk': 95,
    'Artisan Multigrain Loaf': 85,
    'Cold-Pressed Olive Oil': 640,
  };

  const total = Object.entries(basket).reduce(
    (sum, [k, q]) => sum + (priceLookup[k] || 0) * q,
    0
  );

  return (
    <div className="min-h-full bg-white text-zinc-950">
      <nav className="flex items-center justify-between border-b border-zinc-200 px-6 py-4">
        <span className="font-display text-lg font-bold text-emerald-700">Storemart</span>
        <span className="font-mono text-xs font-semibold text-emerald-800 tabular-nums">
          Basket: ₹{total}
        </span>
      </nav>

      <div className="p-6 lg:p-8 space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-4 rounded-xl border border-emerald-200 bg-emerald-50/60 p-4">
          <div>
            <h1 className="font-display text-xl font-semibold text-zinc-950">
              Daily groceries &amp; fresh produce
            </h1>
            <p className="mt-0.5 text-xs text-zinc-600">Select your preferred delivery window</p>
          </div>
          <div className="flex gap-2">
            {['Today 4–6 PM', 'Tomorrow 8–10 AM'].map((s) => (
              <button
                key={s}
                type="button"
                onClick={() => setSlot(s)}
                className={`rounded-md px-3 py-1.5 text-xs font-medium ${
                  slot === s ? 'bg-emerald-700 text-white' : 'border border-emerald-200 bg-white text-zinc-700'
                }`}
              >
                {s}
              </button>
            ))}
          </div>
        </div>

        <div className="flex flex-wrap gap-2">
          {(['All', 'Produce', 'Dairy', 'Pantry'] as const).map((a) => (
            <button
              key={a}
              type="button"
              onClick={() => setAisle(a)}
              className={`rounded-md px-3 py-1.5 text-xs font-medium ${
                aisle === a ? 'bg-zinc-950 text-white' : 'bg-zinc-100 text-zinc-700'
              }`}
            >
              {a}
            </button>
          ))}
        </div>

        <div className={`grid gap-4 ${isMobile ? 'grid-cols-1' : 'grid-cols-2 lg:grid-cols-4'}`}>
          {groceries.map((g) => {
            const qty = basket[g.name] || 0;
            return (
              <div key={g.name} className="flex flex-col justify-between rounded-xl border border-zinc-200 p-4">
                <div>
                  <span className="text-[11px] text-emerald-700">{g.aisle} · {g.unit}</span>
                  <h3 className="mt-1 font-display text-sm font-semibold">{g.name}</h3>
                </div>
                <div className="mt-4 flex items-center justify-between">
                  <span className="font-mono text-sm font-semibold tabular-nums">₹{g.price}</span>
                  <div className="inline-flex items-center gap-2 rounded-md border border-zinc-200 px-2 py-1 text-xs font-mono">
                    <button type="button" onClick={() => adjust(g.name, -1)} aria-label="Remove one">
                      −
                    </button>
                    <span className="tabular-nums">{qty}</span>
                    <button type="button" onClick={() => adjust(g.name, 1)} aria-label="Add one">
                      +
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

/* 8. BOOKINGDO LIVE SITE */
function LiveBookingDo({ project, isMobile }: { project: ProjectItem; isMobile: boolean }) {
  const [service, setService] = useState('Architecture Consultation');
  const [day, setDay] = useState('Thu, Dec 10');
  const [time, setTime] = useState('11:30 AM');
  const [confirmed, setConfirmed] = useState(false);

  return (
    <div className="min-h-full bg-white text-zinc-950">
      <nav className="flex items-center justify-between border-b border-zinc-200 px-6 py-4">
        <span className="font-display text-lg font-bold text-sky-700">BookingDo</span>
        <span className="text-xs text-zinc-500">Live Availability Engine</span>
      </nav>

      <div className={`grid gap-8 p-6 lg:p-10 ${isMobile ? 'grid-cols-1' : 'grid-cols-12 items-start'}`}>
        <div className={isMobile ? '' : 'col-span-6 space-y-4'}>
          <div className="h-56 overflow-hidden rounded-xl border border-zinc-200">
            {project.imagePath && (
              <img
                src={project.imagePath}
                alt="BookingDo architectural studio lounge"
                referrerPolicy="no-referrer"
                className="h-full w-full object-cover"
              />
            )}
          </div>
          <h1 className="font-display text-2xl font-semibold">
            Studio Néo · Space &amp; Consultation Booking
          </h1>
          <p className="text-sm text-zinc-600">
            Choose your session type and reserve an instant slot with zero back-and-forth emails.
          </p>
        </div>

        <div className={`${isMobile ? '' : 'col-span-6'} rounded-xl border border-zinc-200 bg-zinc-50 p-6 space-y-5`}>
          {confirmed ? (
            <div className="rounded-lg border border-sky-200 bg-sky-50 p-4">
              <p className="text-sm font-semibold text-sky-900">Booking Confirmed</p>
              <p className="mt-1 text-xs text-sky-800">
                {service} scheduled for {day} at {time}.
              </p>
              <button
                type="button"
                onClick={() => setConfirmed(false)}
                className="mt-3 text-xs font-medium text-sky-700 underline"
              >
                Book Another Slot
              </button>
            </div>
          ) : (
            <>
              <div>
                <p className="text-xs font-semibold text-zinc-800">1. Select Service</p>
                <div className="mt-2 grid grid-cols-1 gap-2 sm:grid-cols-2">
                  {['Architecture Consultation', 'Private Studio Tour'].map((s) => (
                    <button
                      key={s}
                      type="button"
                      onClick={() => setService(s)}
                      className={`rounded-lg border px-3 py-2 text-left text-xs font-medium ${
                        service === s
                          ? 'border-sky-600 bg-sky-50 text-sky-800'
                          : 'border-zinc-200 bg-white text-zinc-700'
                      }`}
                    >
                      {s}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <p className="flex items-center gap-1.5 text-xs font-semibold text-zinc-800">
                  <Calendar className="h-3.5 w-3.5 text-sky-600" /> 2. Select Date
                </p>
                <div className="mt-2 grid grid-cols-3 gap-2">
                  {['Thu, Dec 10', 'Fri, Dec 11', 'Mon, Dec 14'].map((d) => (
                    <button
                      key={d}
                      type="button"
                      onClick={() => setDay(d)}
                      className={`rounded-md border py-2 text-xs font-medium ${
                        day === d
                          ? 'border-sky-600 bg-sky-600 text-white'
                          : 'border-zinc-200 bg-white text-zinc-700'
                      }`}
                    >
                      {d}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <p className="flex items-center gap-1.5 text-xs font-semibold text-zinc-800">
                  <Clock className="h-3.5 w-3.5 text-sky-600" /> 3. Select Time Slot
                </p>
                <div className="mt-2 grid grid-cols-3 gap-2">
                  {['10:00 AM', '11:30 AM', '2:00 PM'].map((t) => (
                    <button
                      key={t}
                      type="button"
                      onClick={() => setTime(t)}
                      className={`rounded-md border py-2 font-mono text-xs ${
                        time === t
                          ? 'border-sky-600 bg-sky-600 text-white'
                          : 'border-zinc-200 bg-white text-zinc-700'
                      }`}
                    >
                      {t}
                    </button>
                  ))}
                </div>
              </div>

              <button
                type="button"
                onClick={() => setConfirmed(true)}
                className="w-full rounded-lg bg-zinc-950 py-2.5 text-xs font-semibold text-white hover:bg-zinc-800"
              >
                Confirm Appointment
              </button>
            </>
          )}
        </div>
      </div>
    </div>
  );
}

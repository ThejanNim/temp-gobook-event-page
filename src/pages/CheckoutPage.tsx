import { useState } from "react";
import { format } from "date-fns";
import { eventData, tenantData } from "../data/eventData";

const eventDateTime = (() => {
  const start = new Date(eventData.startAt);
  const weekday = format(start, "EEEE");
  const day = format(start, "d");
  const month = format(start, "MMM");
  const time = format(start, "h:mma").toUpperCase();
  return `${weekday} ${day} ${month}, ${time}`;
})();

interface CheckoutTicket {
  id: string;
  name: string;
  price: number;
  isFree: boolean;
  count: number;
}

interface CheckoutPageProps {
  onBack: () => void;
  initialTickets?: CheckoutTicket[];
}

export default function CheckoutPage({ onBack, initialTickets }: CheckoutPageProps) {
  const defaultTickets: CheckoutTicket[] = initialTickets ?? [
    { id: "t1", name: "General Admission", price: 2500, isFree: false, count: 1 },
  ];

  const [tickets, setTickets] = useState<CheckoutTicket[]>(defaultTickets);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [contact, setContact] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [editTicketsOpen, setEditTicketsOpen] = useState(false);
  const [quantities, setQuantities] = useState<Record<string, number>>(
    Object.fromEntries(defaultTickets.map((t) => [t.id, t.count]))
  );

  const isFreeBooking = tickets.every((t) => t.isFree || t.price === 0);

  const totalCount = tickets.reduce((s, t) => s + t.count, 0);
  const totalAmount = tickets.reduce((s, t) => s + (t.isFree ? 0 : t.price * t.count), 0);
  const formattedAmount = new Intl.NumberFormat("en-IN").format(totalAmount);

  const hasAll = name.trim() !== "" && email.trim() !== "" && contact.trim() !== "";

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!hasAll || isSubmitting) return;
    setIsSubmitting(true);
    setTimeout(() => {
      alert("Booking submitted! (static demo)");
      setIsSubmitting(false);
    }, 1500);
  };

  const updateQty = (id: string, delta: number) => {
    setQuantities((prev) => {
      const next = Math.max(0, (prev[id] || 0) + delta);
      return { ...prev, [id]: next };
    });
  };

  const applyTicketChanges = () => {
    const updated = eventData.tickets
      .map((t) => ({
        id: String(t.id),
        name: t.name,
        price: Number(t.price) || 0,
        isFree: t.isFree,
        count: quantities[String(t.id)] || 0,
      }))
      .filter((t) => t.count > 0);
    setTickets(updated.length > 0 ? updated : defaultTickets);
    setEditTicketsOpen(false);
  };

  return (
    <>
      <div className="min-h-screen w-full bg-[#050505]">
        <div className="mx-auto w-full py-2 max-sm:px-4 md:max-w-[671px] lg:max-w-[864px] xl:max-w-[1200px]">
          <div className="flex justify-between">
            <div className="flex items-center gap-2">
              <img src={tenantData.logo} alt={tenantData.name} className="h-6 w-6 rounded-[8px] object-contain" />
              <span className="mobile-headline sm:web-headline text-text-primary-default">{tenantData.name}</span>
            </div>
            <button onClick={onBack} className="web-callout text-text-label cursor-pointer bg-transparent border-none p-0">
              ← Back
            </button>
          </div>
        </div>

        <div className="rounded-[12px] flex w-full gap-4 pt-4 pb-9 md:justify-center px-4">
          <div className="flex w-full flex-col gap-5 md:max-w-[718px] lg:max-w-[718px] xl:max-w-[798px]">
            <div className="flex flex-col justify-between">
              <div className="flex flex-col items-start justify-between gap-8 md:flex-row md:gap-8">

                <div className="flex w-full max-w-[343px] flex-col gap-8 md:w-[calc(50%-8px)] md:max-w-none">
                  <div className="flex flex-col gap-5">
                    <div className="flex flex-col gap-4">
                      <div className="flex gap-1">
                        <span className="web-subheadline text-white/60">Your info</span>
                      </div>

                      <form onSubmit={handleSubmit} className="flex flex-col gap-5">
                        <div className="flex flex-col gap-1">
                          <label className="web-callout text-white/60">Name</label>
                          <input
                            type="text"
                            value={name}
                            onChange={(e) => setName(e.target.value.replace(/[^a-zA-Z ]/g, ""))}
                            placeholder="Your name"
                            autoComplete="name"
                            className="rounded-[8px] bg-neutral-900 border border-neutral-800 hover:border-neutral-700 text-white placeholder:text-neutral-600 px-3 py-2 web-callout focus:outline-none focus:border-blue-500"
                          />
                        </div>

                        <div className="flex flex-col gap-1">
                          <label className="web-callout text-white/60">Email</label>
                          <input
                            type="email"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            placeholder="yourname@example.com"
                            autoComplete="email"
                            className="rounded-[8px] bg-neutral-900 border border-neutral-800 hover:border-neutral-700 text-white placeholder:text-neutral-600 px-3 py-2 web-callout focus:outline-none focus:border-blue-500"
                          />
                        </div>

                        <div className="flex flex-col gap-1">
                          <label className="web-callout text-white/60">Contact</label>
                          <input
                            type="tel"
                            value={contact}
                            onChange={(e) => setContact(e.target.value)}
                            placeholder="+94 7X XXX XXXX"
                            autoComplete="tel"
                            className="rounded-[8px] bg-neutral-900 border border-neutral-800 hover:border-neutral-700 text-white placeholder:text-neutral-600 px-3 py-2 web-callout focus:outline-none focus:border-blue-500"
                          />
                        </div>
                      </form>
                    </div>
                  </div>

                  {!isFreeBooking && (
                    <div className="flex flex-col gap-5">
                      <div className="web-subheadline flex gap-1">
                        <span className="mobile-headline sm:web-subheadline text-white/60">Pay using</span>
                        <span className="mobile-headline sm:web-subheadline text-white">Stripe</span>
                      </div>
                      <div className="rounded-[8px] flex flex-col gap-2">
                        <div className="rounded-[8px] p-px bg-[linear-gradient(90deg,#FBD3A7_0%,#FB7185_25%,#EC4899_50%,#C026D3_75%,#9333EA_100%)]">
                          <div className="rounded-[8px] bg-[rgba(23,23,23,0.6)] flex justify-between py-4 pr-4 pl-3">
                            <span className="web-subheadline text-[14px] text-white">Pay with Stripe</span>
                          </div>
                        </div>
                      </div>
                    </div>
                  )}
                </div>

                <div className="rounded-[12px] flex w-full max-w-[343px] flex-col border border-[#262626] bg-[#171717] md:w-[calc(50%-8px)] md:max-w-none">
                  <div className="rounded-[6px] flex w-full flex-col gap-6 p-5">
                    <div className="rounded-[6px] flex w-full items-center gap-3 p-0">
                      <div className="rounded-[6px] h-16 w-16 shrink-0 overflow-hidden">
                        <img src={eventData.banner} alt="event banner" className="h-full w-full object-cover" />
                      </div>
                      <div className="flex flex-col gap-0 py-0">
                        <span className="mobile-title-3 sm:web-title-3 text-text-primary-default">{eventData.name}</span>
                        <span className="mobile-callout sm:web-callout text-text-label">{eventDateTime}</span>
                      </div>
                    </div>

                    <div className="border-b border-white/20 flex flex-col gap-5 pb-4">
                      <div className="flex flex-col gap-5">
                        <div className="flex flex-col gap-1 px-0">
                          <div className="flex justify-between">
                            <span className="web-body text-text-primary-default">Pass ({totalCount})</span>
                            <button
                              onClick={() => setEditTicketsOpen(true)}
                              className="text-blue-400 hover:text-blue-300 web-callout cursor-pointer bg-transparent border-none p-0"
                            >
                              Edit
                            </button>
                          </div>
                        </div>
                        <div className="flex flex-col gap-2">
                          {tickets.map((ticket) => (
                            <div key={ticket.id} className="rounded-[8px] flex items-center justify-between gap-3 px-0 py-1">
                              <span className="web-body text-text-label">{ticket.count}x {ticket.name}</span>
                              <span className="web-body text-text-label">
                                {ticket.price === 0 || ticket.isFree
                                  ? "Free"
                                  : `Rs. ${new Intl.NumberFormat("en-IN").format(ticket.price * ticket.count)}`}
                              </span>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="flex flex-col gap-6 p-5">
                    <button
                      onClick={handleSubmit}
                      disabled={!hasAll || isSubmitting}
                      className="rounded-[999px] web-headline bg-white font-semibold text-[#171717] hover:bg-neutral-100 h-12 px-4 cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed w-full"
                    >
                      {isFreeBooking
                        ? "Register"
                        : isSubmitting
                          ? "Processing..."
                          : `Confirm & Pay Rs. ${formattedAmount}`}
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {editTicketsOpen && (
        <div className="fixed inset-0 z-50 flex items-end justify-center sm:items-center bg-black/50" onClick={() => setEditTicketsOpen(false)}>
          <div className="rounded-[12px] w-full max-w-[480px] bg-[#171717] p-5 flex flex-col gap-5 max-sm:mb-0 max-sm:rounded-b-none" onClick={(e) => e.stopPropagation()}>
            <h3 className="web-title-3 text-text-primary-default">Select Pass</h3>
            <div className="flex flex-col gap-3">
              {eventData.tickets.map((ticket) => {
                const ticketId = String(ticket.id);
                const qty = quantities[ticketId] || 0;
                const max = ticket.isFree ? 1 : Math.min(10, Number(ticket.availability) || 0);
                return (
                  <div key={ticket.id} className="rounded-[12px] flex h-20 items-center justify-between bg-neutral-800 py-2 pr-2 pl-4">
                    <div className="flex flex-col">
                      <span className="sm:web-headline mobile-subheadline text-text-primary-default">{ticket.name}</span>
                      <span className="mobile-callout sm:web-callout text-text-label">
                        {ticket.isFree ? "Free" : `Rs. ${new Intl.NumberFormat("en-IN").format(ticket.price)}`}
                      </span>
                    </div>
                    <div className="flex items-center rounded-lg">
                      <button
                        onClick={() => updateQty(ticketId, -1)}
                        disabled={qty === 0}
                        className="rounded-[999px] text-white/60 hover:text-white disabled:opacity-40 p-2 bg-transparent border-none cursor-pointer"
                      >
                        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14"/></svg>
                      </button>
                      <span className="mobile-headline sm:web-title-3 text-text-primary-default min-w-12 text-center">
                        {String(qty).padStart(2, "0")}
                      </span>
                      <button
                        onClick={() => updateQty(ticketId, 1)}
                        disabled={qty >= max}
                        className="rounded-[999px] text-white/60 hover:text-white disabled:opacity-40 p-2 bg-transparent border-none cursor-pointer"
                      >
                        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 5v14M5 12h14"/></svg>
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
            <div className="flex items-center justify-between gap-3">
              <button
                onClick={() => setEditTicketsOpen(false)}
                className="flex-1 rounded-[999px] border border-neutral-700 text-white/60 hover:text-white h-12 px-4 web-subheadline cursor-pointer bg-transparent"
              >
                Close
              </button>
              <button
                onClick={applyTicketChanges}
                disabled={Object.values(quantities).every((q) => q === 0)}
                className="flex-1 rounded-[999px] bg-white text-neutral-900 hover:bg-neutral-100 h-12 px-4 web-headline cursor-pointer disabled:opacity-40"
              >
                {Object.values(quantities).reduce((s, q) => s + q, 0) === 0
                  ? "Select Pass"
                  : `Continue · ${Object.values(quantities).reduce((s, q) => s + q, 0)} Pass`}
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}

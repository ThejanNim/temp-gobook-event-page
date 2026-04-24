import { useState } from "react";
import EventPage from "./pages/EventPage";
import CheckoutPage from "./pages/CheckoutPage";

type Page = "event" | "checkout";

export default function App() {
  const [page, setPage] = useState<Page>("event");

  if (page === "checkout") {
    return <CheckoutPage onBack={() => setPage("event")} />;
  }

  return <EventPage onBookNow={() => setPage("checkout")} />;
}

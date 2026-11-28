import { useEffect, useState } from "react";
import { BOOKING_URL } from "@/lib/utils";

const MobileCtaBar = () => {
  const [show, setShow] = useState(false);

  useEffect(() => {
    const onScroll = () => setShow(window.scrollY > 600);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  if (!show) return null;

  return (
    <div className="md:hidden fixed bottom-0 left-0 right-0 z-50 p-3 bg-white/95 backdrop-blur border-t border-line">
      <a
        href={BOOKING_URL}
        target="_blank"
        rel="noopener noreferrer"
        className="flex items-center justify-center w-full min-h-[48px] rounded-[10px] font-semibold text-white"
        style={{ background: "#C2703D" }}
      >
        Book a free 30 min call
      </a>
    </div>
  );
};

export default MobileCtaBar;

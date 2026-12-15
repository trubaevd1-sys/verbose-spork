"use client";

import { useEffect, useState } from "react";
import { OrderButton } from "@/components/form/OrderButton";
import { Icon } from "@/components/ui/Icon";
import { contacts } from "@/content/site";
import { cn } from "@/lib/cn";

/**
 * Закріплена панель «Замовити» внизу екрана на мобільних.
 * З'являється, коли перший екран прокручено, і ховається біля форми заявки й футера,
 * щоб не дублювати кнопки й не перекривати контакти.
 */
export function MobileCta() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const update = () => {
      const scrolled = window.scrollY > window.innerHeight * 0.8;
      const nearEnd =
        window.innerHeight + window.scrollY > document.documentElement.scrollHeight - 900;
      const formInView = Array.from(document.querySelectorAll("main form")).some((f) => {
        const r = f.getBoundingClientRect();
        return r.top < window.innerHeight && r.bottom > 0;
      });
      setVisible(scrolled && !nearEnd && !formInView);
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, []);

  return (
    <div
      className={cn(
        "fixed inset-x-0 bottom-0 z-30 border-t border-line bg-bg/90 px-4 pt-3 pb-[calc(0.75rem+env(safe-area-inset-bottom))] backdrop-blur-xl transition-transform duration-300 md:hidden",
        visible ? "translate-y-0" : "pointer-events-none translate-y-full",
      )}
      aria-hidden={!visible}
      inert={!visible}
    >
      <div className="flex items-center gap-3">
        <OrderButton className="flex-1">Замовити логотип</OrderButton>
        {contacts.telegram.enabled && (
          <a
            href={contacts.telegram.url}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Написати в Telegram"
            className="grid size-12 shrink-0 place-items-center rounded-full bg-telegram text-bg"
          >
            <Icon name="telegram" size={22} />
          </a>
        )}
      </div>
    </div>
  );
}

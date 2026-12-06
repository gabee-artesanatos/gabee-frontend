"use client";

import Image from "next/image";

export function WhatsAppButton() {
  function handleClick() {
    //TODO: fazer um popup de confirmação de redirecionamento ao WhatsApp
  }

  return (
    <button
      type="button"
      onClick={handleClick}
      aria-label="Conversar com a Gabee pelo WhatsApp"
      title="Conversar pelo WhatsApp"
      className="fixed right-6 bottom-6 z-40 inline-flex size-14 cursor-pointer items-center justify-center rounded-full bg-[#25D366] text-white shadow-lg transition-transform duration-200 hover:scale-105 hover:bg-[#20BD5A] focus-visible:outline-none focus-visible:ring-3 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background active:scale-95"
    >
      <Image
        src="/whatsapp.png"
        alt="Logo Whatsapp"
        width={95}
        height={95}
        className="h-10 w-auto brightness-0 invert"
      />
    </button>
  );
}

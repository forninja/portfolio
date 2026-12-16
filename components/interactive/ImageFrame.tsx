"use client";

import Image from "next/image";
import * as Dialog from "@radix-ui/react-dialog";
import { X } from "lucide-react";

type Props = { src: string; alt: string; caption?: string; priority?: boolean };

export function ImageFrame({ src, alt, caption, priority }: Props) {
  return (
    <Dialog.Root>
      <Dialog.Trigger asChild>
        <button
          type="button"
          className="group relative block w-full overflow-hidden rounded-xl border border-hair bg-mist text-left focus-visible:outline-2 focus-visible:outline-azure"
        >
          <Image
            src={src}
            alt={alt}
            width={1200}
            height={760}
            className="h-auto w-full transition-transform duration-500 group-hover:scale-[1.02]"
            priority={priority}
          />
          {caption && (
            <span className="absolute bottom-3 left-3 rounded-md border border-hair bg-paper/90 px-2.5 py-1 text-[12px] text-ink">
              {caption}
            </span>
          )}
        </button>
      </Dialog.Trigger>
      <Dialog.Portal>
        <Dialog.Overlay className="fixed inset-0 z-[90] bg-paper/92 backdrop-blur-sm data-[state=open]:animate-fade-in" />
        <Dialog.Content className="fixed inset-0 z-[100] flex items-center justify-center p-4 focus:outline-none data-[state=open]:animate-fade-in">
          <Dialog.Title className="sr-only">{alt}</Dialog.Title>
          <Image
            src={src}
            alt={alt}
            width={1600}
            height={1000}
            className="max-h-[88vh] w-auto rounded-xl border border-hair object-contain"
          />
          <Dialog.Close
            className="absolute right-5 top-5 flex size-11 items-center justify-center rounded-full border border-hair bg-paper text-ink"
            aria-label="Close"
          >
            <X size={20} />
          </Dialog.Close>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}

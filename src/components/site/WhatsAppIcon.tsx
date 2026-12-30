import type { SVGProps } from "react";

export default function WhatsAppIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg
      viewBox="0 0 24 24"
      width="20"
      height="20"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      {...props}
    >
      <path d="m3 21 1.8-5A9 9 0 1 1 8 20.1Z" />
      <path d="M8.1 7.5c.3-.5.7-.5 1-.1l1 1.6c.2.3.1.7-.3 1l-.5.4c.9 1.7 1.9 2.7 3.6 3.5l.5-.7c.3-.4.6-.4.9-.2l1.9 1c.5.3.5.6.2 1.1-.6 1-1.6 1.3-2.6 1-3.3-.9-6.6-4.2-7-6.7-.2-.8.5-1.6 1.3-1.9Z" />
    </svg>
  );
}

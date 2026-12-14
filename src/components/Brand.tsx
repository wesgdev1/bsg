import Link from "next/link";

export function Brand() {
  return (
    <Link href="/" className="brand" aria-label="BSG, inicio">
      <svg viewBox="0 0 42 36" width="40" aria-hidden="true">
        <path fill="#59beff" d="M0 33 15 3h10L10 33Z" />
        <path fill="#3082ff" d="M14 33 29 3h10L24 33Z" />
        <path fill="#2055ee" d="m28 33 7-14 7 14Z" />
      </svg>
      BSG
    </Link>
  );
}

const paths = {
  arrow: "M4 12h16m-7-7 7 7-7 7",
  down: "M12 4v16m-7-7 7 7 7-7",
  bolt: "M13 2 3 14h8l-1 8 11-13h-9l1-7Z",
  shield:
    "M12 2c3 2 6 3 9 3v6c0 6-5 9-9 11-4-2-9-5-9-11V5c3 0 6-1 9-3ZM8.5 12l2.5 2.5 5-5",
  headset:
    "M3 14v-3a9 9 0 0 1 18 0v6a4 4 0 0 1-4 4h-5M3 12h4v6H5a2 2 0 0 1-2-2Zm18 0h-4v6h3",
  card: "M4 4h16q2 0 2 2v12q0 2-2 2H4q-2 0-2-2V6q0-2 2-2ZM2 9h20M6 15h4",
  menu: "M3 6h18M3 12h18M3 18h18",
  close: "M5 5l14 14M5 19 19 5",
  chat: "M21.7 11.8A9.7 9.7 0 0 1 7.4 20.4L2 22l1.5-5.3A9.7 9.7 0 1 1 21.7 11.8Z",
};

export function Icon({ name }: { name: keyof typeof paths }) {
  return (
    <svg
      aria-hidden="true"
      width="22"
      height="22"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d={paths[name]} />
      {name === "chat" && (
        <path
          stroke="none"
          fill="currentColor"
          d="M8 6.7q1-.3 1.4.5l1 2.2c.3.7-.5 1.2-1 1.9q1.1 2.2 3.8 3.3l1.2-1.5q.3-.3.9 0l2.1 1q.6.2.3 1.4c-.6 2.4-3.5 2.2-6.4.5-3.8-2.3-6.6-7-3.3-9.3"
        />
      )}
    </svg>
  );
}

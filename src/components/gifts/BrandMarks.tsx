export function SwadMark({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 220 78"
      aria-hidden="true"
      fill="none"
    >
      <text
        x="110"
        y="40"
        textAnchor="middle"
        fill="#E31C23"
        fontFamily="Georgia, 'Times New Roman', serif"
        fontSize="42"
        fontWeight="700"
        letterSpacing="-1.5"
      >
        Swad
      </text>
      <rect x="18" y="50" width="184" height="22" rx="2" fill="#1B3A6B" />
      <rect
        x="18"
        y="50"
        width="184"
        height="22"
        rx="2"
        stroke="#C41E3A"
        strokeWidth="2"
      />
      <text
        x="110"
        y="66"
        textAnchor="middle"
        fill="#F4E7B2"
        fontFamily="Georgia, 'Times New Roman', serif"
        fontSize="13"
      >
        indian restaurant
      </text>
    </svg>
  );
}

export function DavesMark({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 220 78"
      aria-hidden="true"
      fill="none"
    >
      <text
        x="110"
        y="34"
        textAnchor="middle"
        fill="#FFFFFF"
        fontFamily="Impact, Haettenschweiler, 'Arial Black', sans-serif"
        fontSize="28"
        letterSpacing="1.5"
      >
        {"DAVE'S"}
      </text>
      <text
        x="110"
        y="64"
        textAnchor="middle"
        fill="#FFFFFF"
        fontFamily="Impact, Haettenschweiler, 'Arial Black', sans-serif"
        fontSize="24"
        letterSpacing="1.2"
      >
        HOT CHICKEN
      </text>
    </svg>
  );
}

export function DavesChickenMark({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 64 64"
      aria-hidden="true"
      fill="none"
    >
      <circle cx="32" cy="34" r="22" fill="#F8EF18" />
      <path d="M32 8c4 6 3 10 0 14-3-4-4-8 0-14Z" fill="#E31C23" />
      <path d="M24 12c5 5 5 9 2 13-5-3-6-8-2-13Z" fill="#E31C23" />
      <path d="M40 12c-5 5-5 9-2 13 5-3 6-8 2-13Z" fill="#E31C23" />
      <circle cx="24" cy="32" r="5.5" fill="#FFFFFF" />
      <circle cx="40" cy="32" r="5.5" fill="#FFFFFF" />
      <circle cx="25" cy="33" r="2.6" fill="#111111" />
      <circle cx="41" cy="33" r="2.6" fill="#111111" />
      <path
        d="M22 44c4 6 16 6 20 0-3 2-7 3-10 3s-7-1-10-3Z"
        fill="#E31C23"
      />
      <path d="M28 42h8l-4 5-4-5Z" fill="#F4C430" />
    </svg>
  );
}

export default function FlagES({ size = 36 }) {
  const height = 24;
  return (
    <svg
      width={size}
      height={height}
      viewBox="0 0 36 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <rect width="36" height="24" fill="#AA151B" />
      <rect y="6" width="36" height="12" fill="#F1BF00" />
      <rect y="18" width="36" height="6" fill="#AA151B" />
    </svg>
  );
}

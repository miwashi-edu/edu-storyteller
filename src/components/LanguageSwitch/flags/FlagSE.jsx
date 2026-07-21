export default function FlagSE({ size = 36 }) {
  const height = 24;
  return (
    <svg
      width={size}
      height={height}
      viewBox="0 0 36 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <rect width="36" height="24" fill="#006AA7" />
      <rect x="11" width="4" height="24" fill="#FECC00" />
      <rect y="10" width="36" height="4" fill="#FECC00" />
    </svg>
  );
}

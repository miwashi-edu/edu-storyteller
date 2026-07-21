export default function FlagGB({ size = 36 }) {
  const height = 24;
  return (
    <svg
      width={size}
      height={height}
      viewBox="0 0 36 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <rect width="36" height="24" fill="#00247D" />
      <polygon points="0,0 3,0 36,21 36,24 33,24 0,3" fill="#FFF" />
      <polygon points="36,0 33,0 0,21 0,24 3,24 36,3" fill="#FFF" />
      <polygon points="0,0 1.5,0 36,22.5 36,24 34.5,24 0,1.5" fill="#CF142B" />
      <polygon points="36,0 34.5,0 0,22.5 0,24 1.5,24 36,1.5" fill="#CF142B" />
      <rect x="15" width="6" height="24" fill="#FFF" />
      <rect y="9" width="36" height="6" fill="#FFF" />
      <rect x="17" width="2" height="24" fill="#CF142B" />
      <rect y="11" width="36" height="2" fill="#CF142B" />
    </svg>
  );
}

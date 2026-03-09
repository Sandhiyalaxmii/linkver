export default function BannerGraphics() {
  return (
    <div className="absolute right-0 top-0 h-full w-1/2 flex items-center justify-center opacity-40">

      <svg
        width="200"
        height="120"
        viewBox="0 0 200 120"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <circle cx="40" cy="60" r="6" fill="#16a34a" />
        <circle cx="100" cy="30" r="6" fill="#ec4899" />
        <circle cx="160" cy="70" r="6" fill="#16a34a" />

        <line x1="40" y1="60" x2="100" y2="30" stroke="#16a34a" strokeWidth="2"/>
        <line x1="100" y1="30" x2="160" y2="70" stroke="#ec4899" strokeWidth="2"/>
      </svg>

    </div>
  )
}
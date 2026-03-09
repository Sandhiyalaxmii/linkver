export default function Navbar() {
  return (
    <nav className="w-full flex items-center justify-between px-10 py-5">
      
      {/* Logo */}
      <div className="text-2xl font-bold text-green-600 dark:text-green-400">
        Linkver
      </div>

      {/* Right side */}
      <div className="text-green-700 dark:text-green-300 font-medium cursor-pointer hover:opacity-70">
        Generate
      </div>

    </nav>
  )
}
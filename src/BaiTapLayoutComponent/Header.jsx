function Header() {
  return (
    <header className="bg-gray-900 py-3">
      <nav className="mx-auto flex max-w-6xl flex-col gap-2 px-4 sm:flex-row sm:items-center sm:justify-between">
        <a href="#" className="text-xl text-white">
          Start Bootstrap
        </a>
        <ul className="flex flex-wrap gap-4">
          <li>
            <a href="#" className="text-white">
              Home
            </a>
          </li>
          <li>
            <a href="#" className="text-gray-400 hover:text-gray-200">
              About
            </a>
          </li>
          <li>
            <a href="#" className="text-gray-400 hover:text-gray-200">
              Services
            </a>
          </li>
          <li>
            <a href="#" className="text-gray-400 hover:text-gray-200">
              Contact
            </a>
          </li>
        </ul>
      </nav>
    </header>
  )
}

export default Header

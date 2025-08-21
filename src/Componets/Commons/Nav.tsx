function Nav () {
    return (
        <nav className="hidden md:flex space-x-0.5 text-sm sm:hidden tracking-[0.25em]">
            <a href="#about" className="px-4 py-3 hover:bg-gray-300">About</a>
            <a href="#menu" className="px-4 py-3 hover:bg-gray-300">Menu</a>
            <a href="#contact" className="px-4 py-3 hover:bg-gray-300">Contact</a>
        </nav>
    );
}
export default Nav;
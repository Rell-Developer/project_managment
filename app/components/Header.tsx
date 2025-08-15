import Link from "next/link";

// Header
const Header = () => {
    return (
        <header className="bg-slate-50 py-5 shadow">
            <nav className="px-3 md:px-0 w-full md:w-5/6 mx-auto flex justify-between items-center">
                <h3 className="text-black font-bold uppercase">Project Managment</h3>
                <div className="flex">
                    {/* Inicio */}
                    <NavItem title="Home" direction="/"/>
                    {/* Dashboard */}
                    <NavItem title="Dashboard" direction="/graphs"/>
                </div>
            </nav>
        </header>
    )
}

// NavItem
const NavItem = ({ title, direction }: { title: string; direction: string }) => {
    return (
        <div className="mx-5 text-black">
            <Link href={direction}>
                <p>
                    { title }
                </p>
            </Link>
        </div>
    )
}

export default Header;
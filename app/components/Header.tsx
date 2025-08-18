import Link from "next/link";
import { FaHome, FaChartPie } from "react-icons/fa";
import type { NavItemProps } from "../types";

// Header
const Header = () => {
    return (
        <header className="bg-color2 py-5 shadow">
            <nav className="px-3 md:px-0 w-full md:w-5/6 mx-auto flex justify-between items-center">
                <Link className="font-bold uppercase" href={"/"}>Project Managment</Link>
                <div className="flex">
                    {/* Inicio */}
                    <NavItem title="Home" direction="/" icon="home"/>
                    {/* Dashboard */}
                    <NavItem title="Dashboard" direction="/graphs" icon="graphs"/>
                </div>
            </nav>
        </header>
    )
}

// NavItem
const NavItem = ({ title, direction, icon }: NavItemProps) => {
    return (
        <div className="mx-5">
            <Link href={direction} className="flex items-center space-x-2">
                {
                    icon == "home" ? <FaHome/>:<FaChartPie/>
                }
                <p>
                    { title }
                </p>
            </Link>
        </div>
    )
}

export default Header;
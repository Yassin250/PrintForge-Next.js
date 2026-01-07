"use client";

import Link from "next/link";
import NavLink from "./NavLink";
import { usePathname } from "next/navigation";
import Image from "next/image";


export default function Navbar() {
  const pathname = usePathname();
    return (

        <header className="w-full bg-white">
        <nav className="flex justify-between px-6 py-4">
    
          <div>
            <Link href="/">
            <Image 
              src="/printforge-logo.svg"
              alt="PrintForge Logo"
              width={200}
              height={60}
              className="hidden h-auto md:block"
            />

          
            <Image
              src="/printforge-logo.svg"
              alt="PrintForge Logo"
              width={40}
              height={40}
              className="block h-auto md:hidden"
            />

           </Link>   
           </div>
           
          <ul className="flex items-center gap-1.5">
          <NavLink href="/3d-models" isActive={pathname === "/3d-models"}>3D Models</NavLink>
          <NavLink href="/about" isActive={pathname === "/about"}>About</NavLink>
        </ul>
        </nav>
        </header>

    )
}
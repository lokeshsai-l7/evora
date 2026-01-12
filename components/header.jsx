import Image from "next/image";
import Link from "next/link";
import React from "react";

const Header = () => {
  return (
    <>
      <nav className="fixed top-0 left-0 right-0 background/80 backdrop-blur-xl z-20 border-b">
        <div className="max-w-7xl mx-auto px-6 py-0 flex items-center justify-between">
          <Link href={"/"} className="flex items-center">
            <Image
              src="/evora2.png"
              alt="Evora logo"
              height={500}
              width={500}
              className="h-18 w-full"
              priority
            />
          </Link>
        </div>
      </nav>
    </>
  );
};

export default Header;

import React from "react";
import Image from "next/image";
import Link from "next/link";

const Header = () => {
  return (
    <>
      <nav className="fixed top-0 left-0 right-0 bg-background/80 backdrop-blur-xl z-20 border-b">
        <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center ">
          {/* logo */}
          <Link href={"/"} className="flex items-center">
            <Image
              src="/logo.png"
              alt="Logo"
              width={50}
              height={50}
              className="mr-4"
              priority
            />
          </Link>

          {/* search & location-Desktop only */}

          {/* ride side actions */}
        </div>
        {/* search & location for mobile */}
      </nav>
    </>
  );
};

export default Header;

"use client";

import { headerData } from "@/constants/data";
import Link from "next/link";
import { usePathname } from "next/navigation";
import React from "react";

const HeaderMenu = () => {
  const pathname = usePathname();
  console.log("Current Pathname:", pathname);

  return (
    <div className="hidden md:inline-flex w-1/3 items-center gap-6 text-sm capitalize font-semibold text-lightcolor">
      {headerData?.map((item) => (
        <Link
          key={item.title}
          href={item?.href}
          className={`hover:text-shop_light_green hoverEffect relative group ${pathname === item.href && "text-shop_light_green"}`}
        >
          {item?.title}
        </Link>
      ))}
    </div>
  );
};

export default HeaderMenu;

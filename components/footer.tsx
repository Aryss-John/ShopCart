import React from "react";
import Container from "./container";
import FooterTop from "./footerTop";
import Logo from "./logo";
import { SubText, SubTitle } from "./text";
import { quickLinks, categoriesData } from "@/constants/data";
import Link from "next/link";
import { Input } from "./ui/input";
import { Button } from "./ui/button";

const Footer = () => {
  return (
    <footer className="bg-white border-t">
      <Container>
        <FooterTop />
        <div className="py-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          <div className="space-y-4">
            <Logo />
            <SubText>
              Discover curated gadgets and tech collections at Shopcartyt, your
              go-to online store for the latest in electronics and accessories.
            </SubText>
          </div>
          <div>
            <SubTitle>Quick Links</SubTitle>
            <ul className="space-y-3 mt-4">
              {quickLinks?.map((item) => (
                <li key={item?.title}>
                  <Link
                    href={item?.href}
                    className="hover:text-shop_light_green hoverEffect font-medium"
                  >
                    {item?.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <SubTitle>Categories</SubTitle>
            <ul className="space-y-3 mt-4">
              {categoriesData?.map((item) => (
                <li key={item?.title}>
                  <Link
                    href={`/category/${item?.href}`}
                    className="hover:text-shop_light_green hoverEffect font-medium"
                  >
                    {item?.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div className="space-y-4">
            <SubTitle>Newsletter</SubTitle>
            <SubText className="mt-4">
              Subscribe to our newsletter to get the latest updates and offers.
            </SubText>
            <form action="" className="space-y-3">
              <Input type="email" placeholder="Enter your email" required />
              <Button type="submit" className="w-full">
                Subscribe
              </Button>
            </form>
          </div>
        </div>
        <div className="border-t py-6 pb-4 text-center text-sm text-gray-600">
          <div>
            &copy; {new Date().getFullYear()} {""}
            <Logo className="text-sm" />. All rights reserved.
          </div>
        </div>
      </Container>
    </footer>
  );
};

export default Footer;

import Container from "./container";
import Logo from "./logo";
import HeaderMenu from "./headerMenu";
import SearchBar from "./searchBar";
import CartIcon from "./cartIcon";
import FavoritesButton from "./favoritesButton";
import SignIn from "./signIn";
import MobileMenu from "./mobileMenu";
import { currentUser } from "@clerk/nextjs/server";
import { ClerkLoaded, SignedIn, UserButton } from "@clerk/nextjs";

const Header = async () => {
  const user = await currentUser();

  return (
    <header className="bg-white py-5">
      <Container className="flex items-center justify-between text-lightcolor">
        <div className="w-auto md:w-1/3 flex items-center justify-start gap-2 md:gap-0">
          <MobileMenu />
          <Logo />
        </div>
        <HeaderMenu />

        <div className="flex items-center gap-4 w-auto justify-end md:w-1/3">
          <SearchBar />
          <CartIcon />
          <FavoritesButton />
          <ClerkLoaded>
            <SignedIn>
              <UserButton />
            </SignedIn>
            {!user && <SignIn />}
          </ClerkLoaded>
        </div>

        {/* Navigation */}

        {/* Actions */}
      </Container>
    </header>
  );
};

export default Header;

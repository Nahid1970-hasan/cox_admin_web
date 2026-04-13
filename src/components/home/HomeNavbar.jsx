import { useState } from "react";
import { Link, NavLink, useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import styled from "styled-components";
import logo from "../../assets/img/go-green.png";
import { logout } from "../../features/user/user_slice";

const forest = "#0d3d2e";
const forestLight = "#1a5c45";
const accent = "#e89a3c";
const muted = "#5c6c66";

const Bar = styled.header`
  position: sticky;
  top: 0;
  z-index: 200;
  background: #fff;
  box-shadow: 0 1px 0 rgba(13, 61, 46, 0.08);
`;

const Inner = styled.div`
  max-width: 1240px;
  margin: 0 auto;
  padding: 0.15rem 1.25rem;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 1rem;
`;

const Logo = styled(NavLink)`
  font-family: "Fraunces", Georgia, serif;
  font-weight: 700;
  font-size: 1.35rem;
  letter-spacing: -0.02em;
  color: ${forest};
  text-decoration: none;
  white-space: nowrap;
  &:hover {
    color: ${forestLight};
  }
`;

const Nav = styled.nav`
  display: none;
  @media (min-width: 900px) {
    display: flex;
    align-items: center;
    gap: 2rem;
  }
`;

const navLinkLook = `
  font-family: "DM Sans", system-ui, sans-serif;
  font-size: 0.9rem;
  font-weight: 500;
  color: ${muted};
  text-decoration: none;
  transition: color 0.2s;
  &:hover {
    color: ${forest};
  }
`;

const NavLinkStyled = styled(NavLink)`
  ${navLinkLook}
  text-transform: uppercase;
  font-size: 0.72rem;
  letter-spacing: 0.07em;
  padding-bottom: 4px;
  border-bottom: 2px solid transparent;
  &.active {
    color: ${forest};
    border-bottom-color: ${accent};
  }
`;

const HashRouteLink = styled(Link)`
  ${navLinkLook}
  text-transform: uppercase;
  font-size: 0.72rem;
  letter-spacing: 0.07em;
  padding-bottom: 4px;
  border-bottom: 2px solid transparent;
`;

const Icons = styled.div`
  display: flex;
  align-items: center;
  gap: 0.35rem;
`;

const iconBtnCss = `
  display: flex;
  align-items: center;
  justify-content: center;
  width: 42px;
  height: 42px;
  border: none;
  background: transparent;
  color: ${forest};
  border-radius: 10px;
  cursor: pointer;
  transition: background 0.2s;
  &:hover {
    background: rgba(13, 61, 46, 0.08);
  }
`;

const IconBtn = styled.button`
  ${iconBtnCss}
`;

const IconLink = styled(NavLink)`
  ${iconBtnCss}
`;

const CartLink = styled(NavLink)`
  ${iconBtnCss}
`;

const MenuToggle = styled.button`
  display: flex;
  align-items: center;
  justify-content: center;
  width: 42px;
  height: 42px;
  border: none;
  background: transparent;
  color: ${forest};
  @media (min-width: 900px) {
    display: none;
  }
`;

const MobileNav = styled.div`
  display: ${({ $open }) => ($open ? "flex" : "none")};
  flex-direction: column;
  padding: 0 1.25rem 1rem;
  gap: 0.5rem;
  border-top: 1px solid rgba(13, 61, 46, 0.08);
  @media (min-width: 900px) {
    display: none;
  }
`;

const MobileNavLink = styled(NavLink)`
  font-family: "DM Sans", system-ui, sans-serif;
  font-weight: 500;
  color: ${forest};
  text-decoration: none;
  padding: 0.65rem 0;
  border-bottom: 1px solid rgba(0, 0, 0, 0.06);
`;

const MobileLogoutBtn = styled.button`
  font-family: "DM Sans", system-ui, sans-serif;
  font-weight: 500;
  color: ${forest};
  text-decoration: none;
  padding: 0.65rem 0;
  border-bottom: 1px solid rgba(0, 0, 0, 0.06);
  width: 100%;
  text-align: left;
  border-top: none;
  border-left: none;
  border-right: none;
  background: none;
  cursor: pointer;
`;

const MobileHashRouteLink = styled(Link)`
  font-family: "DM Sans", system-ui, sans-serif;
  font-weight: 500;
  color: ${forest};
  text-decoration: none;
  padding: 0.65rem 0;
  border-bottom: 1px solid rgba(0, 0, 0, 0.06);
`;

function IconSearch() {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
      <circle cx="11" cy="11" r="7" />
      <path d="M21 21l-4.35-4.35" />
    </svg>
  );
}

function IconUser() {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
      <circle cx="12" cy="7" r="4" />
    </svg>
  );
}

function IconHeart() {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
    </svg>
  );
}

function IconCart() {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <circle cx="9" cy="21" r="1" />
      <circle cx="20" cy="21" r="1" />
      <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6" />
    </svg>
  );
}

function IconMenu() {
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <path d="M4 6h16M4 12h16M4 18h16" />
    </svg>
  );
}

function IconAdmin() {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <rect x="3" y="3" width="7" height="9" rx="1" />
      <rect x="14" y="3" width="7" height="5" rx="1" />
      <rect x="14" y="12" width="7" height="9" rx="1" />
      <rect x="3" y="16" width="7" height="5" rx="1" />
    </svg>
  );
}

function IconLogout() {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <path
        d="M9 21H5a2 2 0 01-2-2V5a2 2 0 012-2h4M16 17l5-5-5-5M21 12H9"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

const navItems = [
  { kind: "route", to: "/", label: "Home", end: true },
  { kind: "route", to: "/shop", label: "Shop" },
  { kind: "route", to: "/about", label: "About" },
  { kind: "route", to: "/pages", label: "Pages" },
  { kind: "hash", to: "/#blog", label: "Blog" },
  { kind: "hash", to: "/#footer-contact", label: "Contact" },
];

export function HomeNavbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { login, role } = useSelector((s) => s.user);
  const isAdmin = login && role === "admin";

  const closeMobile = () => setMenuOpen(false);

  const handleLogout = () => {
    dispatch(logout());
    navigate("/", { replace: true });
    closeMobile();
  };

  return (
    <Bar>
      <Inner>
        <Logo to="/" end>
              <img src={logo} alt="G0-GREEN" width={100} height={100}  />
        </Logo>
        <Nav aria-label="Main">
          {navItems.map((item) =>
            item.kind === "route" ? (
              <NavLinkStyled key={item.to} to={item.to} end={item.end}>
                {item.label}
              </NavLinkStyled>
            ) : (
              <HashRouteLink key={item.to} to={item.to}>
                {item.label}
              </HashRouteLink>
            )
          )}
        </Nav>
        <Icons>
          <IconBtn type="button" aria-label="Search">
            <IconSearch />
          </IconBtn>
          {isAdmin ? (
            <>
              <IconLink to="/admin" aria-label="Admin dashboard" title="Admin">
                <IconAdmin />
              </IconLink>
              <IconBtn type="button" aria-label="Log out" title="Log out" onClick={handleLogout}>
                <IconLogout />
              </IconBtn>
            </>
          ) : (
            <IconLink to="/login" aria-label="Account" title="Account">
              <IconUser />
            </IconLink>
          )}
          <IconBtn type="button" aria-label="Wishlist">
            <IconHeart />
          </IconBtn>
          <CartLink to="/cart" aria-label="Cart" title="Cart">
            <IconCart />
          </CartLink>
          <MenuToggle
            type="button"
            aria-expanded={menuOpen}
            aria-label="Menu"
            onClick={() => setMenuOpen((o) => !o)}
          >
            <IconMenu />
          </MenuToggle>
        </Icons>
      </Inner>
      <MobileNav $open={menuOpen}>
        {navItems.map((item) =>
          item.kind === "route" ? (
            <MobileNavLink key={item.to} to={item.to} end={item.end} onClick={closeMobile}>
              {item.label}
            </MobileNavLink>
          ) : (
            <MobileHashRouteLink key={item.to} to={item.to} onClick={closeMobile}>
              {item.label}
            </MobileHashRouteLink>
          )
        )}
        <MobileNavLink to="/cart" onClick={closeMobile}>
          Cart
        </MobileNavLink>
        {isAdmin ? (
          <>
            <MobileNavLink to="/admin" onClick={closeMobile}>
              Admin dashboard
            </MobileNavLink>
            <MobileLogoutBtn type="button" onClick={handleLogout}>
              Log out
            </MobileLogoutBtn>
          </>
        ) : (
          <MobileNavLink to="/login" onClick={closeMobile}>
            Login
          </MobileNavLink>
        )}
      </MobileNav>
    </Bar>
  );
}

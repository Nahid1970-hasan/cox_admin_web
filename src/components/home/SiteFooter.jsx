import { Link } from "react-router-dom";
import {
  Footer,
  FooterGrid,
  FooterBrand,
  FooterColTitle,
  FooterLink,
  SocialRow,
  FooterBottom,
} from "../../pages/shopLanding.styles.jsx";

export function SiteFooter() {
  return (
    <Footer id="footer-contact">
      <FooterGrid>
        <div>
          <FooterBrand>G0-GREEN</FooterBrand>
          <p style={{ fontSize: "0.9rem", lineHeight: 1.6, maxWidth: "280px" }}>
            Indoor plants, pots, and guidance—so you can grow a greener home with confidence.
          </p>
          <SocialRow>
            <a href="#footer-contact" aria-label="Facebook">
              f
            </a>
            <a href="#footer-contact" aria-label="Twitter">
              t
            </a>
            <a href="#footer-contact" aria-label="LinkedIn">
              in
            </a>
            <a href="#footer-contact" aria-label="Instagram">
              ig
            </a>
          </SocialRow>
        </div>
        <div>
          <FooterColTitle>Quick links</FooterColTitle>
          <FooterLink as={Link} to="/">
            Home
          </FooterLink>
          <FooterLink as={Link} to="/about">
            About
          </FooterLink>
          <FooterLink as={Link} to="/shop">
            Shop
          </FooterLink>
          <FooterLink as={Link} to="/#blog">
            Blog
          </FooterLink>
        </div>
        <div>
          <FooterColTitle>My account</FooterColTitle>
          <FooterLink as={Link} to="/login">
            Profile
          </FooterLink>
          <FooterLink as={Link} to="/cart">
            Cart
          </FooterLink>
          <FooterLink href="#">Wishlist</FooterLink>
        </div>
        <div>
          <FooterColTitle>Contact</FooterColTitle>
          <p
            style={{
              fontSize: "0.9rem",
              margin: "0 0 0.5rem",
              color: "rgba(255,255,255,0.75)",
            }}
          >
            12 Green Street, Dhaka
          </p>
          <FooterLink href="tel:+8800000000000">+880 000 000 0000</FooterLink>
          <FooterLink href="mailto:hello@beautiflowers.test">hello@beautiflowers.test</FooterLink>
        </div>
      </FooterGrid>
      <FooterBottom>
        <span>© {new Date().getFullYear()} G0-GREEN. All rights reserved.</span>
        <span style={{ display: "flex", gap: "1rem" }}>
          <a href="#" style={{ color: "inherit" }}>
            Privacy
          </a>
          <a href="#" style={{ color: "inherit" }}>
            Terms
          </a>
        </span>
      </FooterBottom>
    </Footer>
  );
}

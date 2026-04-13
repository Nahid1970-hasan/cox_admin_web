import { getProductById, formatMoney } from "../data/catalog";
import { useAddToCart } from "../hooks/useAddToCart";
import {
  Page,
  Hero,
  HeroVisual,
  HeroTitle,
  HeroSub,
  BtnPrimary,
  HeroAside,
  FeaturedCard,
  BadgeNew,
  FeaturedImg,
  Price,
  BtnSm,
  FeatureStrip,
  FeatureInner,
  FeatureItem,
  Section,
  SectionTitle,
  CatGrid,
  CatCard,
  CatBtn,
  BlockSpacer,
  AboutGrid,
  AboutTitle,
  Bullet,
  AboutVisual,
  ExpBadge,
  ProductGrid,
  ProductCard,
  SaleDot,
  PImg,
  PName,
  PPrice,
  NewsSection,
  NewsInner,
  NewsTitle,
  NewsForm,
  PopularSplit,
  SaleBanner,
  TestiSection,
  TestiCard,
  QuoteMark,
  Stars,
  TestiAuthor,
  BlogGrid,
  BlogCard,
  IgRow,
} from "./shopLanding.styles.jsx";

import homeHero from "../assets/img/home.jpg";

const u = (id, w = 600) =>
  `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${w}&q=80`;

const categories = [
  { label: "Gift plants", img: u("photo-1485955900006-10f4d324d411", 800) },
  { label: "Best seller", img: u("photo-1459411552884-841db9b3cc2a", 800) },
  { label: "Plants care", img: u("photo-1509423350716-97f9360b995e", 800) },
  { label: "New arrivals", img: u("photo-1512428559087-560fa0db07f6", 800) },
];

const bestSellerIds = [2, 3, 4, 5, 6, 7, 8, 10];

const popularIds = bestSellerIds.slice(0, 6);

const blogPosts = [
  {
    title: "How to grow plants at home",
    meta: "12 Mar 2026 · Garden tips",
    img: u("photo-1463936575829-25148e1db1b8", 600),
  },
  {
    title: "Best light for indoor greens",
    meta: "02 Mar 2026 · Care guide",
    img: u("photo-1416879595882-3373a0480b5b", 600),
  },
  {
    title: "Watering schedule that works",
    meta: "22 Feb 2026 · Basics",
    img: u("photo-1501004318641-b39e6451bec6", 600),
  },
];

const ig = [
  u("photo-1459411552884-841db9b3cc2a", 400),
  u("photo-1485955900006-10f4d324d411", 400),
  u("photo-1509423350716-97f9360b995e", 400),
  u("photo-1512428559087-560fa0db07f6", 400),
  u("photo-1593691509543-55c546402934", 400),
  u("photo-1466692476869-aef1dfb1e735", 400),
];

function IconTruck() {
  return (
    <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
      <path d="M1 3h15v13H1zM16 8h4l3 3v5h-7V8z" />
      <circle cx="5.5" cy="18.5" r="2.5" />
      <circle cx="18.5" cy="18.5" r="2.5" />
    </svg>
  );
}

function IconHeadset() {
  return (
    <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
      <path d="M3 18v-6a9 9 0 0 1 18 0v6" />
      <path d="M21 19a2 2 0 0 1-2 2h-1v-8h4v6zM3 19a2 2 0 0 0 2 2h1v-8H2v6z" />
    </svg>
  );
}

function IconReturn() {
  return (
    <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
      <path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8" />
      <path d="M3 3v5h5" />
    </svg>
  );
}

function IconCard() {
  return (
    <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
      <rect x="2" y="5" width="20" height="14" rx="2" />
      <path d="M2 10h20" />
    </svg>
  );
}

export default function Home() {
  const addToCart = useAddToCart();
  const featuredProduct = getProductById(9);

  return (
    <Page>
      <Hero>
        <HeroVisual $heroBg={homeHero}>
          <HeroTitle>Discover plant for your interior</HeroTitle>
          <HeroSub>
            Fresh foliage, modern pots, and simple care guides—everything you need to style your
            space with living green.
          </HeroSub>
          <BtnPrimary type="button">Shop now</BtnPrimary>
        </HeroVisual>
        <HeroAside>
          {featuredProduct ? (
            <FeaturedCard>
              <BadgeNew>New</BadgeNew>
              <FeaturedImg src={featuredProduct.img} alt="" />
              <PName>{featuredProduct.name}</PName>
              <Price>
                <strong>{formatMoney(featuredProduct.priceNow)}</strong>
              </Price>
              <BtnSm type="button" onClick={() => addToCart(featuredProduct.id)}>
                Add to cart
              </BtnSm>
            </FeaturedCard>
          ) : null}
        </HeroAside>
      </Hero>

      <FeatureStrip>
        <FeatureInner>
          <FeatureItem>
            <IconTruck />
            Fast delivery
          </FeatureItem>
          <FeatureItem>
            <IconHeadset />
            24/7 service
          </FeatureItem>
          <FeatureItem>
            <IconReturn />
            Easy returns
          </FeatureItem>
          <FeatureItem>
            <IconCard />
            Safe payment
          </FeatureItem>
        </FeatureInner>
      </FeatureStrip>

      <BlockSpacer as="div" id="shop-collections">
        <Section>
          <SectionTitle>Shop favorite collections</SectionTitle>
          <CatGrid>
            {categories.map((c) => (
              <CatCard key={c.label} $img={c.img}>
                <CatBtn type="button">{c.label}</CatBtn>
              </CatCard>
            ))}
          </CatGrid>
        </Section>
      </BlockSpacer>

      <Section id="about-plants">
        <AboutGrid>
          <div>
            <AboutTitle>Plants make life better. We make plants easy.</AboutTitle>
            <ul style={{ listStyle: "none", padding: 0, margin: "0 0 1.25rem" }}>
              <Bullet>
                <span style={{ color: "#e89a3c" }}>✦</span>
                Best quality sourced with care
              </Bullet>
              <Bullet>
                <span style={{ color: "#e89a3c" }}>✦</span>
                Fair prices for every budget
              </Bullet>
            </ul>
            <p style={{ color: "#5c6c66", lineHeight: 1.65, marginBottom: "1.25rem", fontSize: "0.95rem" }}>
              From low-light survivors to statement trees, we help you pick the right plant and keep
              it thriving—without the jargon.
            </p>
            <BtnPrimary type="button">Read more</BtnPrimary>
          </div>
          <AboutVisual>
            <ExpBadge>
              30+
              <small>years</small>
            </ExpBadge>
          </AboutVisual>
        </AboutGrid>
      </Section>

      <BlockSpacer as="div" id="best-sellers">
        <Section>
          <SectionTitle>Our best seller</SectionTitle>
          <ProductGrid>
            {bestSellerIds.map((pid) => {
              const p = getProductById(pid);
              if (!p) return null;
              return (
                <ProductCard key={p.id}>
                  {p.sale ? <SaleDot title="Sale" /> : null}
                  <PImg src={p.img} alt="" />
                  <PName>{p.name}</PName>
                  <PPrice>{formatMoney(p.priceNow)}</PPrice>
                  <BtnSm type="button" onClick={() => addToCart(p.id)}>
                    Add to cart
                  </BtnSm>
                </ProductCard>
              );
            })}
          </ProductGrid>
        </Section>
      </BlockSpacer>

      <Section id="newsletter">
        <NewsSection>
          <NewsInner>
            <NewsTitle>Subscribe &amp; get 10% off</NewsTitle>
            <NewsForm onSubmit={(e) => e.preventDefault()}>
              <input type="email" placeholder="Your email address" aria-label="Email" />
              <BtnPrimary type="submit">Subscribe</BtnPrimary>
            </NewsForm>
          </NewsInner>
        </NewsSection>
      </Section>

      <Section>
        <SectionTitle>Most popular</SectionTitle>
        <PopularSplit>
          <SaleBanner>
            Sale plant
            <span>Up to 50% off selected greens</span>
          </SaleBanner>
          <ProductGrid>
            {popularIds.map((pid) => {
              const p = getProductById(pid);
              if (!p) return null;
              return (
                <ProductCard key={`pop-${p.id}`}>
                  {p.sale ? <SaleDot /> : null}
                  <PImg src={p.img} alt="" />
                  <PName>{p.name}</PName>
                  <PPrice>{formatMoney(p.priceNow)}</PPrice>
                  <BtnSm type="button" onClick={() => addToCart(p.id)}>
                    Add to cart
                  </BtnSm>
                </ProductCard>
              );
            })}
          </ProductGrid>
        </PopularSplit>
      </Section>

      <TestiSection>
        <TestiCard>
          <QuoteMark>“</QuoteMark>
          <Stars>★★★★★</Stars>
          <p style={{ fontSize: "1rem", lineHeight: 1.6, color: "#374151" }}>
            The plants arrived healthy and the care notes were actually helpful. Our living room has
            never looked better.
          </p>
          <TestiAuthor>
            <img src={u("photo-1472099645785-5658abf4ff4e", 200)} alt="" />
            <div>
              <strong>Steve Jobs</strong>
              <span>Plant enthusiast</span>
            </div>
          </TestiAuthor>
        </TestiCard>
      </TestiSection>

      <BlockSpacer as="div" id="blog">
        <Section>
          <SectionTitle>Our blog &amp; article</SectionTitle>
          <BlogGrid>
            {blogPosts.map((post) => (
              <BlogCard key={post.title}>
                <img src={post.img} alt="" />
                <div className="body">
                  <div className="meta">{post.meta}</div>
                  <h3>{post.title}</h3>
                  <a href="#blog">Read more</a>
                </div>
              </BlogCard>
            ))}
          </BlogGrid>
        </Section>
      </BlockSpacer>

      <Section>
        <SectionTitle>Follow us on Instagram</SectionTitle>
        <IgRow>
          {ig.map((src, i) => (
            <img key={i} src={src} alt="" />
          ))}
        </IgRow>
      </Section>
    </Page>
  );
}

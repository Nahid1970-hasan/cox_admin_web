import { useMemo, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { catalog } from "../data/catalog";
import { useAddToCart } from "../hooks/useAddToCart";
import {
  PageWrap,
  BreadcrumbBar,
  BreadcrumbInner,
  ShopLayout,
  Sidebar,
  SideTitle,
  SideBlock,
  SearchRow,
  SearchBtn,
  CatList,
  CatRow,
  CheckLabel,
  PriceLabels,
  RangeWrap,
  FeaturedMini,
  TagCloud,
  TagBtn,
  ResetBtn,
  MainCol,
  Toolbar,
  ResultCount,
  ToolSelect,
  ViewToggle,
  ViewBtn,
  ProductGrid,
  ProductGridList,
  Card,
  ArchWrap,
  ArchFrame,
  HoverBar,
  HoverIcon,
  PName,
  PriceRow,
  PriceNow,
  PriceWas,
  CardBody,
} from "./pages.styles.jsx";

const u = (id, w = 500) =>
  `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${w}&q=80`;

const categories = [
  { id: "bonsai", label: "Bonsai", count: 10 },
  { id: "house", label: "House Plants", count: 24 },
  { id: "indoor", label: "Indoor Living", count: 18 },
  { id: "perennials", label: "Perennials", count: 14 },
  { id: "succulents", label: "Succulents", count: 22 },
  { id: "tropical", label: "Tropical", count: 16 },
];

const tags = ["Plants", "Green Dreams", "Seeds", "Copes", "Indoor", "Pots", "Rare"];

const products = catalog;

const featured = catalog.slice(0, 3);

function IconSearch() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <circle cx="11" cy="11" r="7" />
      <path d="M21 21l-4.35-4.35" />
    </svg>
  );
}

function IconEye() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" />
      <circle cx="12" cy="12" r="3" />
    </svg>
  );
}

function IconCompare() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <path d="M8 3H5a2 2 0 0 0-2 2v3m18 0V5a2 2 0 0 0-2-2h-3m0 18h3a2 2 0 0 0 2-2v-3M3 16v3a2 2 0 0 0 2 2h3" />
    </svg>
  );
}

function IconHeart() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
    </svg>
  );
}

function IconCart() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <circle cx="9" cy="21" r="1" />
      <circle cx="20" cy="21" r="1" />
      <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6" />
    </svg>
  );
}

function IconGrid() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
      <rect x="3" y="3" width="7" height="7" rx="1" />
      <rect x="14" y="3" width="7" height="7" rx="1" />
      <rect x="3" y="14" width="7" height="7" rx="1" />
      <rect x="14" y="14" width="7" height="7" rx="1" />
    </svg>
  );
}

function IconList() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
      <rect x="3" y="4" width="18" height="3" rx="1" />
      <rect x="3" y="10" width="18" height="3" rx="1" />
      <rect x="3" y="16" width="18" height="3" rx="1" />
    </svg>
  );
}

export default function Pages() {
  const navigate = useNavigate();
  const addToCart = useAddToCart();
  const [search, setSearch] = useState("");
  const [catSet, setCatSet] = useState(() => new Set());
  const [sizes, setSizes] = useState(() => new Set());
  const [minPrice, setMinPrice] = useState(39);
  const [maxPrice, setMaxPrice] = useState(1346);
  const [activeTag, setActiveTag] = useState("Copes");
  const [sort, setSort] = useState("default");
  const [catFilter, setCatFilter] = useState("all");
  const [view, setView] = useState("grid");

  const toggleCat = (id) => {
    setCatSet((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };

  const toggleSize = (s) => {
    setSizes((prev) => {
      const next = new Set(prev);
      if (next.has(s)) next.delete(s);
      else next.add(s);
      return next;
    });
  };

  const resetAll = () => {
    setSearch("");
    setCatSet(new Set());
    setSizes(new Set());
    setMinPrice(39);
    setMaxPrice(1346);
    setActiveTag(null);
    setSort("default");
    setCatFilter("all");
  };

  const filtered = useMemo(() => {
    let list = [...products];
    if (search.trim()) {
      const q = search.toLowerCase();
      list = list.filter((p) => p.name.toLowerCase().includes(q));
    }
    list = list.filter((p) => p.priceNow >= minPrice && p.priceNow <= maxPrice);
    return list;
  }, [search, minPrice, maxPrice]);

  const total = 30;
  const showing = filtered.length;

  const productCard = (p) => (
    <Card key={p.id} $list={view === "list"}>
      <ArchWrap $list={view === "list"}>
        <ArchFrame $list={view === "list"}>
          <Link
            to={`/product/${p.id}`}
            style={{ display: "block", height: "100%", lineHeight: 0 }}
          >
            <img src={p.img} alt="" style={{ width: "100%", height: "100%", objectFit: "cover" }} />
          </Link>
          <HoverBar>
            <HoverIcon
              type="button"
              aria-label="Quick view"
              onClick={() => navigate(`/product/${p.id}`)}
            >
              <IconEye />
            </HoverIcon>
            <HoverIcon type="button" aria-label="Compare">
              <IconCompare />
            </HoverIcon>
            <HoverIcon type="button" aria-label="Wishlist">
              <IconHeart />
            </HoverIcon>
            <HoverIcon
              type="button"
              aria-label="Add to cart"
              onClick={(e) => {
                e.preventDefault();
                e.stopPropagation();
                addToCart(p.id);
              }}
            >
              <IconCart />
            </HoverIcon>
          </HoverBar>
        </ArchFrame>
      </ArchWrap>
      <CardBody>
        <Link
          to={`/product/${p.id}`}
          style={{ textDecoration: "none", color: "inherit" }}
        >
          <PName>{p.name}</PName>
          <PriceRow>
            <PriceNow>${p.priceNow}</PriceNow>
            {p.priceWas != null ? <PriceWas>${p.priceWas}</PriceWas> : null}
          </PriceRow>
        </Link>
      </CardBody>
    </Card>
  );

  return (
    <PageWrap>
      <BreadcrumbBar>
        <BreadcrumbInner>
          <Link to="/">Home</Link> / Shop Standard
        </BreadcrumbInner>
      </BreadcrumbBar>

      <ShopLayout>
        <Sidebar>
          <SideBlock>
            <SideTitle>Search</SideTitle>
            <SearchRow>
              <input
                type="search"
                placeholder="Search products..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                aria-label="Search products"
              />
              <SearchBtn type="button" aria-label="Search">
                <IconSearch />
              </SearchBtn>
            </SearchRow>
          </SideBlock>

          <SideBlock>
            <SideTitle>Product Category</SideTitle>
            <CatList>
              {categories.map((c) => (
                <CatRow key={c.id}>
                  <CheckLabel>
                    <input
                      type="checkbox"
                      checked={catSet.has(c.id)}
                      onChange={() => toggleCat(c.id)}
                    />
                    {c.label} ({c.count})
                  </CheckLabel>
                </CatRow>
              ))}
            </CatList>
          </SideBlock>

          <SideBlock>
            <SideTitle>Price</SideTitle>
            <RangeWrap>
              <input
                type="range"
                min={39}
                max={1346}
                value={minPrice}
                onChange={(e) => {
                  const v = Number(e.target.value);
                  setMinPrice(Math.min(v, maxPrice - 1));
                }}
              />
            </RangeWrap>
            <RangeWrap>
              <input
                type="range"
                min={39}
                max={1346}
                value={maxPrice}
                onChange={(e) => {
                  const v = Number(e.target.value);
                  setMaxPrice(Math.max(v, minPrice + 1));
                }}
              />
            </RangeWrap>
            <PriceLabels>
              <span>Min Price: ${minPrice}</span>
              <span>Max Price: ${maxPrice}</span>
            </PriceLabels>
          </SideBlock>

          <SideBlock>
            <SideTitle>Size</SideTitle>
            <CatList>
              {["Small", "Medium", "Large"].map((s) => (
                <CatRow key={s}>
                  <CheckLabel>
                    <input
                      type="checkbox"
                      checked={sizes.has(s)}
                      onChange={() => toggleSize(s)}
                    />
                    {s}
                  </CheckLabel>
                </CatRow>
              ))}
            </CatList>
          </SideBlock>

          <SideBlock>
            <SideTitle>Featured Products</SideTitle>
            {featured.map((f) => (
              <FeaturedMini key={f.id}>
                <Link
                  to={`/product/${f.id}`}
                  style={{
                    display: "flex",
                    gap: "0.65rem",
                    alignItems: "center",
                    textDecoration: "none",
                    color: "inherit",
                  }}
                >
                  <img src={f.img} alt="" />
                  <div>
                    <strong>{f.name}</strong>
                    <span>${f.priceNow}</span>
                    {f.priceWas != null ? (
                      <span style={{ textDecoration: "line-through", marginLeft: 6, color: "#888" }}>
                        ${f.priceWas}
                      </span>
                    ) : null}
                  </div>
                </Link>
              </FeaturedMini>
            ))}
          </SideBlock>

          <SideBlock>
            <SideTitle>Tags</SideTitle>
            <TagCloud>
              {tags.map((t) => (
                <TagBtn
                  key={t}
                  type="button"
                  $active={activeTag === t}
                  onClick={() => setActiveTag((cur) => (cur === t ? null : t))}
                >
                  {t}
                </TagBtn>
              ))}
            </TagCloud>
          </SideBlock>

          <ResetBtn type="button" onClick={resetAll}>
            Reset all filters
          </ResetBtn>
        </Sidebar>

        <MainCol>
          <Toolbar>
            <ResultCount>
              Showing {showing ? `1–${showing}` : "0"} of {total} Results
            </ResultCount>
            <ToolSelect
              aria-label="Sort"
              value={sort}
              onChange={(e) => setSort(e.target.value)}
            >
              <option value="default">Default sorting</option>
              <option value="price-low">Price: low to high</option>
              <option value="price-high">Price: high to low</option>
              <option value="name">Name A–Z</option>
            </ToolSelect>
            <ToolSelect
              aria-label="Categories"
              value={catFilter}
              onChange={(e) => setCatFilter(e.target.value)}
            >
              <option value="all">Categories</option>
              {categories.map((c) => (
                <option key={c.id} value={c.id}>
                  {c.label}
                </option>
              ))}
            </ToolSelect>
            <ViewToggle>
              <ViewBtn
                type="button"
                $on={view === "grid"}
                onClick={() => setView("grid")}
                aria-label="Grid view"
              >
                <IconGrid />
              </ViewBtn>
              <ViewBtn
                type="button"
                $on={view === "list"}
                onClick={() => setView("list")}
                aria-label="List view"
              >
                <IconList />
              </ViewBtn>
            </ViewToggle>
          </Toolbar>

          {view === "grid" ? (
            <ProductGrid>{filtered.map(productCard)}</ProductGrid>
          ) : (
            <ProductGridList>{filtered.map(productCard)}</ProductGridList>
          )}
        </MainCol>
      </ShopLayout>
    </PageWrap>
  );
}

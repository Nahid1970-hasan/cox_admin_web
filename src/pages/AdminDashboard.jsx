import { useEffect } from "react";
import { Link } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import styled from "styled-components";
import { loadPage } from "../features/page/page_slice";
import { catalog, formatMoney } from "../data/catalog";

const forest = "#0d3d2e";
const accent = "#e89a3c";

const Intro = styled.div`
  margin-bottom: 1.75rem;
`;

const Sub = styled.p`
  margin: 0;
  font-size: 0.92rem;
  color: #5c6c66;
  line-height: 1.55;
`;

const Grid = styled.div`
  display: grid;
  gap: 1rem;
  grid-template-columns: repeat(auto-fill, minmax(200px, 1fr));
`;

const Card = styled.div`
  background: #fff;
  border-radius: 14px;
  padding: 1.25rem 1.35rem;
  border: 1px solid rgba(13, 61, 46, 0.1);
  box-shadow: 0 4px 14px rgba(15, 23, 42, 0.06);
`;

const CardLabel = styled.p`
  margin: 0 0 0.35rem;
  font-size: 0.72rem;
  font-weight: 700;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  color: #6b7280;
`;

const CardValue = styled.p`
  margin: 0;
  font-family: "DM Sans", system-ui, sans-serif;
  font-size: 1.65rem;
  font-weight: 800;
  color: ${forest};
`;

const CardHint = styled.p`
  margin: 0.5rem 0 0;
  font-size: 0.78rem;
  color: #9ca3af;
`;

const Actions = styled.div`
  margin-top: 1.75rem;
  display: flex;
  flex-wrap: wrap;
  gap: 0.75rem;
`;

const ActionLink = styled(Link)`
  display: inline-flex;
  align-items: center;
  padding: 0.65rem 1.15rem;
  border-radius: 999px;
  font-family: "DM Sans", system-ui, sans-serif;
  font-size: 0.82rem;
  font-weight: 700;
  text-decoration: none;
  background: ${forest};
  color: #fff;
  &:hover {
    background: #1a5c45;
  }
`;

const ActionGhost = styled(Link)`
  display: inline-flex;
  align-items: center;
  padding: 0.65rem 1.15rem;
  border-radius: 999px;
  font-family: "DM Sans", system-ui, sans-serif;
  font-size: 0.82rem;
  font-weight: 700;
  text-decoration: none;
  border: 2px solid rgba(13, 61, 46, 0.2);
  color: ${forest};
  &:hover {
    border-color: ${accent};
    color: ${forest};
  }
`;

export default function AdminDashboard() {
  const dispatch = useDispatch();
  const username = useSelector((s) => s.user.username);

  useEffect(() => {
    dispatch(
      loadPage({
        title: "Dashboard",
        button: false,
        buttonText: "Add New",
        buttonIcon: null,
      })
    );
    return () => {
      dispatch(
        loadPage({
          title: "",
          button: false,
          buttonText: "Add New",
          buttonIcon: null,
        })
      );
    };
  }, [dispatch]);
  const cartItems = useSelector((s) => s.cart.items);
  const productCount = catalog.length;
  const categories = new Set(catalog.map((p) => p.category)).size;
  const cartLines = cartItems.reduce((n, it) => n + it.qty, 0);
  const saleCount = catalog.filter((p) => p.sale).length;

  return (
    <>
      <Intro>
        <Sub>
          {username ? `Welcome back, ${username}.` : "Welcome."} Here is a quick snapshot of the
          store. Connect a real API to drive these numbers from your backend.
        </Sub>
      </Intro>

      <Grid>
        <Card>
          <CardLabel>Products in catalog</CardLabel>
          <CardValue>{productCount}</CardValue>
          <CardHint>SKUs in `catalog.js`</CardHint>
        </Card>
        <Card>
          <CardLabel>Categories</CardLabel>
          <CardValue>{categories}</CardValue>
          <CardHint>Unique plant categories</CardHint>
        </Card>
        <Card>
          <CardLabel>On sale</CardLabel>
          <CardValue>{saleCount}</CardValue>
          <CardHint>Flagged with sale badge</CardHint>
        </Card>
        <Card>
          <CardLabel>Cart units (demo)</CardLabel>
          <CardValue>{cartLines}</CardValue>
          <CardHint>Total qty across all carts in this session</CardHint>
        </Card>
        <Card>
          <CardLabel>Avg. list price</CardLabel>
          <CardValue>
            {formatMoney(
              catalog.reduce((s, p) => s + p.priceNow, 0) / Math.max(productCount, 1)
            )}
          </CardValue>
          <CardHint>Mean of priceNow</CardHint>
        </Card>
      </Grid>

      <Actions>
        <ActionLink to="/admin/catalog">View catalog</ActionLink>
        <ActionGhost to="/shop" target="_blank" rel="noreferrer">
          Open storefront
        </ActionGhost>
      </Actions>
    </>
  );
}

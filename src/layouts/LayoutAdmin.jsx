import { NavLink, Outlet, useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import styled from "styled-components";
import { logout } from "../features/user/user_slice";
import { runAdminHeaderButton } from "../utils/adminPageHeader";
import logo from "../assets/img/go-green.png";

const forest = "#0d3d2e";
const accent = "#e89a3c";

const Shell = styled.div`
  display: flex;
  min-height: 100vh;
  background: #f4f6f4;
`;

const Sidebar = styled.aside`
  width: 150px;
  flex-shrink: 0;
  background: linear-gradient(180deg, ${forest} 0%, #0a2a20 100%);
  color: #fff;
  display: flex;
  flex-direction: column;
  padding: 1.25rem 0;
  @media (max-width: 750px) {
    width: 72px;
    align-items: center;
  }
`;

const Brand = styled(NavLink)`
  display: flex;
  align-items: center;
  gap: 0.65rem;
  padding: 0 1.25rem 1.5rem;
  margin-bottom: 0.5rem;
  border-bottom: 1px solid rgba(255, 255, 255, 0.12);
  text-decoration: none;
  color: #fff;
  @media (max-width: 768px) {
    padding: 0 0.5rem 1rem;
    justify-content: center;
  }
`;

const BrandImg = styled.img`
  width: 40px;
  height: 40px;
  object-fit: contain;
  border-radius: 8px;
  background: rgba(255, 255, 255, 0.12);
  padding: 4px;
`;

const BrandText = styled.div`
  display: flex;
  flex-direction: column;
  gap: 0.1rem;
  @media (max-width: 768px) {
    display: none;
  }
`;

const BrandTitle = styled.span`
  font-family: "Fraunces", Georgia, serif;
  font-weight: 700;
  font-size: 1rem;
`;

const BrandSub = styled.span`
  font-size: 0.65rem;
  letter-spacing: 0.12em;
  text-transform: uppercase;
  opacity: 0.75;
`;

const Nav = styled.nav`
  display: flex;
  flex-direction: column;
  gap: 0.25rem;
  padding: 0 0.65rem;
  flex: 1;
`;

const SideLink = styled(NavLink)`
  display: flex;
  align-items: left;
  justify-content: left;
  gap: 0.65rem;
  padding: 0.7rem 0.65rem;
  border-radius: 10px;
  font-family: "DM Sans", system-ui, sans-serif;
  font-size: 0.75rem;
  font-weight: 600;
  color: rgba(255, 255, 255, 0.82);
  text-decoration: none;
  transition: background 0.15s, color 0.15s;
  &:hover {
    background: rgba(255, 255, 255, 0.08);
    color: #fff;
  }
  &.active {
    background: rgba(232, 154, 60, 0.22);
    color: #fff;
    box-shadow: inset 0 0 0 1px rgba(232, 154, 60, 0.35);
  }
  @media (max-width: 768px) {
    justify-content: center;
    padding: 0.7rem;
  }
`;

const SideLabel = styled.span`
  @media (max-width: 768px) {
    display: none;
  }
`;

const LogoutBtn = styled.button`
  margin: 1rem 0.65rem 0;
  padding: 0.7rem 0.85rem;
  border: 1px solid rgba(255, 255, 255, 0.2);
  border-radius: 10px;
  background: transparent;
  color: rgba(255, 255, 255, 0.9);
  font-family: "DM Sans", system-ui, sans-serif;
  font-size: 0.82rem;
  font-weight: 600;
  cursor: pointer;
  transition: background 0.15s;
  &:hover {
    background: rgba(220, 38, 38, 0.25);
    border-color: rgba(252, 165, 165, 0.4);
  }
  @media (max-width: 768px) {
    font-size: 0.7rem;
    padding: 0.5rem;
  }
`;

const Main = styled.div`
  flex: 1;
  min-width: 0;
  min-height: 0;
  display: flex;
  flex-direction: column;
`;

const TopBar = styled.header`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 1rem;
  flex-wrap: wrap;
  padding: 1rem 1.5rem;
  background: #fff;
  border-bottom: 1px solid rgba(13, 61, 46, 0.1);
  box-shadow: 0 1px 0 rgba(0, 0, 0, 0.03);
`;

const TopTitleBlock = styled.div`
  display: flex;
  align-items: center;
  gap: 1rem;
  flex: 1;
  min-width: 0;
`;

const TopTitle = styled.h1`
  margin: 0;
  font-family: "DM Sans", system-ui, sans-serif;
  font-size: 1.1rem;
  font-weight: 800;
  color: ${forest};
  letter-spacing: -0.02em;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
`;

const HeaderAddBtn = styled.button`
  display: inline-flex;
  align-items: center;
  gap: 0.4rem;
  flex-shrink: 0;
  border: none;
  border-radius: 10px;
  padding: 0.5rem 1rem;
  font-family: "DM Sans", system-ui, sans-serif;
  font-size: 0.78rem;
  font-weight: 700;
  letter-spacing: 0.04em;
  text-transform: uppercase;
  cursor: pointer;
  background: ${forest};
  color: #fff;
  &:hover {
    background: #1a5c45;
  }
  .material-icons {
    font-size: 18px;
    line-height: 1;
  }
`;

const TopRight = styled.div`
  display: flex;
  align-items: center;
  gap: 0.75rem;
  flex-shrink: 0;
`;

const UserChip = styled.span`
  font-size: 0.8rem;
  color: #5c6c66;
  font-weight: 600;
`;

const Content = styled.div`
  flex: 1;
  min-height: 0;
  display: flex;
  flex-direction: column;
  padding: 1.5rem;
  overflow-x: hidden;
  overflow-y: auto;
  @media (min-width: 900px) {
    padding: 2rem 2.25rem;
  }
`;

function IconGrid() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <rect x="3" y="3" width="7" height="7" rx="1" />
      <rect x="14" y="3" width="7" height="7" rx="1" />
      <rect x="3" y="14" width="7" height="7" rx="1" />
      <rect x="14" y="14" width="7" height="7" rx="1" />
    </svg>
  );
}

function IconLeaf() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <path d="M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.48 19 2c1 2 2 6.5 1.2 10.4M11 20C11 14 9 12 4 10.9m7 9.1v-3" />
    </svg>
  );
}

export default function LayoutAdmin() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const username = useSelector((s) => s.user.username);
  const { title, button, buttonText, buttonIcon } = useSelector((s) => s.page);

  const handleLogout = () => {
    dispatch(logout());
    navigate("/", { replace: true });
  };

  return (
    <Shell>
      <Sidebar>
        <Brand to="/admin" end>
          <BrandImg src={logo} alt="" />
          <BrandText>
            <BrandTitle>G0-GREEN</BrandTitle>
            <BrandSub>Admin portal</BrandSub>
          </BrandText>
        </Brand>
        <Nav aria-label="Admin">
          <SideLink to="/admin" end>
            <IconGrid />
            <SideLabel>Dashboard</SideLabel>
          </SideLink>
          <SideLink to="/admin/catalog">
            <IconLeaf />
            <SideLabel>Catalog</SideLabel>
          </SideLink>
          <SideLink to="/admin/client-setup">
            <IconLeaf />
            <SideLabel>Client Setup</SideLabel>
          </SideLink>
        </Nav>
        <LogoutBtn type="button" onClick={handleLogout}>
          Log out
        </LogoutBtn>
      </Sidebar>
      <Main>
        <TopBar>
          <TopTitleBlock>
            <TopTitle>{title || "Admin"}</TopTitle>
            {button ? (
              <HeaderAddBtn type="button" onClick={() => runAdminHeaderButton()}>
                {buttonIcon ? (
                  <span className="material-icons" aria-hidden>
                    {buttonIcon}
                  </span>
                ) : null}
                {buttonText}
              </HeaderAddBtn>
            ) : null}
          </TopTitleBlock>
          <TopRight>
            <UserChip>{username ? `Signed in as ${username}` : "Administrator"}</UserChip>
          </TopRight>
        </TopBar>
        <Content>
          <Outlet />
        </Content>
      </Main>
    </Shell>
  );
}

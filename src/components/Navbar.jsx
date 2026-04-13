import { Suspense, useEffect, useRef, useState } from "react"; 
import { useDispatch, useSelector } from "react-redux";
import { NavLink } from "react-router-dom";
import styled from "styled-components";
import { loadPublicData } from "../features/page/navbar_slice";
import { useOutsideClicker } from "../utils/helper";
import { Container } from "./style/Container_styled";
import { Loader } from "./style/Loader_styled";
import { StyledNavbar } from "./style/navbar_styled";
import { PublicMenu } from "./PublicMenu";



export const Navbar = () => {
  const [open, setOpen] = useState(false);
  const wraperRef = useRef(null);
  const dispatch = useDispatch();  
  const menuData = useSelector((state) => state.publicData);
  useOutsideClicker(wraperRef, () => {
    setOpen(false); 
  });
 
  useEffect(() => { 
    dispatch(loadPublicData());
  }, []);

  return (
    <Suspense fallback={<Loader />}>
      <Container border={"none"}>
        <StyledNavbar>
          <Container border={"none"}>
            <div>
              <ul> 
                {menuData?.publicMenu?.map((item, i) => (
                    <PublicMenu key={i} item={item} />
                ))}              
              </ul>
            </div>
            <div>
              <ul>
                 
                <li>
                  <NavLink to="/login">Login</NavLink>
                </li>
              </ul>
            </div>
          </Container>
        </StyledNavbar> 
      </Container>
    </Suspense>
  );
};

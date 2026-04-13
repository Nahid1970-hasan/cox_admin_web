import { StyledHeaderTop } from "./style/headertop_styled";
import logo from "../assets/login.svg";
import { Link ,useNavigate} from "react-router-dom"
import { useEffect, useState } from "react";
import { useOutsideClicker } from "../utils/helper";
import { useRef } from "react"; 
import { StyledNavbar } from "../components/style/navbar_styled";
import { Typography } from "../components/style/Typography_styled";
import styled from "styled-components";
import { Flex } from "./style/Flex_styled";
import { theme  } from "../styles/theme";
import { useSelector } from "react-redux";
const CustFlex = styled(Flex)`
padding: 5px; 
`;
const CustDiv = styled.div`  
    display: flex;
    width:100%;
    justify-content: space-between;
    padding: 5px 10px; 
    margin: ${({ margin }) => (margin ? margin : "0")};
    & > ul {
        position: relative;
        display: flex;
        & li {
          position: relative;
          list-style: none;
          text-align: left;
          margin: auto 0;
          a {
            text-decoration: none;
            padding: 8px;
          }
        }
        & svg {
          stroke: none;
          fill: ${({ theme }) => theme.colors.primary};
        }
      } 
`;
export const HeaderTop = ({ search }) => {
    const [open, setOpen] = useState(false);

    const user = useSelector((state) => state.user);
    const navigate = useNavigate();       
    
    const wraperRef = useRef(null);

    useOutsideClicker(wraperRef, () => { setOpen(false) });
 
    useEffect(() => { 
        if (user.login) { 
           navigate("/app");
          }  
      }, [user]);

    return <>
    {/* <StyledNavbar position={"block"} width={"auto"}>
                    <CustDiv>
                        <CustFlex md ={9} >
                            <Typography
                                fontSize="12px"
                                textAlign="center"
                                fontWeight="bold"
                                color="barFont">
                                Online Tenderer Database System (OTDS)
                            </Typography>
                        </CustFlex> 
                    </CustDiv> 
    </StyledNavbar> */}
     <StyledHeaderTop padding={"0"} search={search}>
        <div style={{width: "100%", background: theme.colors.banner}}>
            <Link to="/">
                <img src={logo} srcSet={` `} />
            </Link>
        </div>
    </StyledHeaderTop>

    </>
}
   
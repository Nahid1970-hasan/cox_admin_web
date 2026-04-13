import { useEffect, useRef, useState } from "react";
import { NavLink } from "react-router-dom";
import { useOutsideClicker } from "../utils/helper";
import { Menu } from "./Menu";
import { MenuItem } from "./style/MenuItem_styled";
import { Typography } from "./style/Typography_styled";

export const PublicMenu = ({ item }) => { 
    const [subMod, setSubMod] = useState(false); 
    const subModRef = useRef(null);
    useOutsideClicker(subModRef, () => {setSubMod(false)});
 
  return (
    <>
    {
        !item?.sub_module ?
        <li><NavLink to={item?.page_name} end>{item.module_name}</NavLink> </li>
         :(<li>
             <div ref={subModRef}>
                     <a
                       href="#"
                       onClick={() => (
                         setSubMod(!subMod)
                       )}
                     >
                       {item.module_name}
                     </a>
                     <Menu open={subMod}> 
                       {
                         item?.sub_module?.map((j,k)=>(
                             <MenuItem
                             key={k}
                             onClick={() => (
                               setSubMod(!subMod)
                             )}
                           >
                             <NavLink to={j.page_name}>
                               <Typography
                                 textAlign={"left"}
                               >
                                 {j.sub_module_name}
                               </Typography>
                             </NavLink>
                           </MenuItem>
                         ))
                       } 
                  
                    </Menu>
             </div>
         </li>)
    }
   </>
  );
};

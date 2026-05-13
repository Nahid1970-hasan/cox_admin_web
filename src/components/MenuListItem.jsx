import { NavLink } from "react-router-dom";

export const MenuListItem = ({ title, link, icon }) => {
    // const [pageTitle, setTitle] = useState("");
    // const menuRef = useRef(null);
    // const dispatch = useDispatch();
    // const [flag, setFlag] = useState(false);
    // //const page = useSelector(state => state.page);

    // //console.log(page);

    // function menuClickHandeler() {
    //     // console.log(menuRef.current.innerText);
    //     setTitle(menuRef.current.innerText);
    //     setFlag(!flag);
    // }

    // useEffect(() => {
    //     pageTitle != "" &&
    //         dispatch(loadPage({ title: pageTitle }));
    // }, [flag]);

    const safeLink = typeof link === "string" && link.length > 0 ? link : "#";

    return (
        <li>
            <NavLink to={safeLink} end>
                {
                    !!icon &&
                    <span className="material-icons md-18">{icon}</span>
                }
                <span>
                    {title}
                </span>
            </NavLink>
        </li>);
}
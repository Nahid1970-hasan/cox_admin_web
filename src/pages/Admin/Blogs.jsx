import { useEffect } from "react";
import { useDispatch } from "react-redux";
import { loadPage, resetPageHeader } from "../../features/page/page_slice";
import { registerAdminHeaderButton, clearAdminHeaderButton } from "../../utils/adminPageHeader";
import { Flex } from "../../components/style/Flex_styled";
import { BlogsGrid } from "../Grid/BlogsGrid";


export default function Blogs() {
  const dispatch = useDispatch();

  useEffect(() => {
    dispatch(
      loadPage({
        title: "Blogs",
        button: true,
        buttonText: "Add Blog",
        buttonIcon: "add",
      })
    );

    registerAdminHeaderButton(() => {
      window.dispatchEvent(new CustomEvent("admin:add-blog"));
    });

    return () => {
      clearAdminHeaderButton();
      dispatch(resetPageHeader());
    };
  }, [dispatch]);

  return (
    <Flex row>
      <Flex md={12} padding="0 !important">
        <BlogsGrid />
      </Flex>
    </Flex>
  );
}

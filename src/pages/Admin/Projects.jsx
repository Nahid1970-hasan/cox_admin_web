import { useEffect } from "react";
import { useDispatch } from "react-redux";
import { loadPage, resetPageHeader } from "../../features/page/page_slice";
import { registerAdminHeaderButton, clearAdminHeaderButton } from "../../utils/adminPageHeader";
import { ProjectsGrid } from "../Grid/ProjectsGrid";
import { Flex } from "../../components/style/Flex_styled";


export default function Projects() {
  const dispatch = useDispatch();

  useEffect(() => {
    dispatch(
      loadPage({
        title: "Projects",
        button: true,
        buttonText: "Add New",
        buttonIcon: "add",
      })
    );

    // The add button is handled inside ProjectsGrid.
    registerAdminHeaderButton(() => {
      window.dispatchEvent(new CustomEvent("admin:add-project"));
    });

    return () => {
      clearAdminHeaderButton();
      dispatch(resetPageHeader());
    };
  }, [dispatch]);

  return (
    <Flex row>
      <Flex md={12} padding="0 !important">
        <ProjectsGrid />
      </Flex>
    </Flex>
  );
}

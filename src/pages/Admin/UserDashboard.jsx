import { useEffect } from "react";
import { useDispatch } from "react-redux";
import { loadPage, resetPageHeader } from "../../features/page/page_slice";
import { registerAdminHeaderButton, clearAdminHeaderButton } from "../../utils/adminPageHeader";
import { UserDashboardGrid } from "./UserDashboardGrid";
import { Flex } from "../../components/style/Flex_styled";

export default function UserDashboard() {
  const dispatch = useDispatch();

  useEffect(() => {
    dispatch(
      loadPage({
        title: "Users Dashboard",
        button: false,
        buttonText: "Add User",
        buttonIcon: "add",
      })
    );

    // The actual add-user action is handled inside UserDashboardGrid.
    registerAdminHeaderButton(() => {
      window.dispatchEvent(new CustomEvent("admin:add-user"));
    });

    return () => {
      clearAdminHeaderButton();
      dispatch(resetPageHeader());
    };
  }, [dispatch]);

  return (
    <Flex row>
      <Flex md={12} padding="0 !important">
        <UserDashboardGrid />
      </Flex>
    </Flex>
  );
}

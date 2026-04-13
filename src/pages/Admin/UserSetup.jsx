import { useEffect, useState } from "react";
import { useDispatch } from "react-redux";
import { CardBody } from "../../components/style/Card_styled";
import { loadPage, resetPageHeader } from "../../features/page/page_slice";
import { registerAdminHeaderButton, clearAdminHeaderButton } from "../../utils/adminPageHeader";
import { AdminPageFill } from "../../layouts/AdminPageFill";
import { UserSetupGrid } from "./UserSetupGrid";
import { UserModal } from "./UserModal";
import { Flex } from "../../components/style/Flex_styled";

export default function UserSetup() {
  const dispatch = useDispatch();
  const [open, setOpen] = useState(false);


  useEffect(() => {
    dispatch(
      loadPage({
        title: "User Setup",
        button: true,
        onclick: () => {
          setOpen(true)
        },
        buttonText: "Add New",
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
    <>
      <Flex row>
        <Flex md={12} padding="0 !important">
          <UserSetupGrid />
        </Flex>

      </Flex>
      <UserModal open={open} setOpen={setOpen} data={{}} add />
    </>
  );
}

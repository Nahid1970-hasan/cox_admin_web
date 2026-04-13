import { useEffect } from "react";
import { useDispatch } from "react-redux";
import { loadPage, resetPageHeader } from "../../features/page/page_slice";
import { registerAdminHeaderButton, clearAdminHeaderButton } from "../../utils/adminPageHeader";
import { Flex } from "../../components/style/Flex_styled";
import { ClientSetupGrid } from "../Grid/ClientSetupgrid";

export default function ClientSetup() {
  const dispatch = useDispatch();

  useEffect(() => {
    dispatch(
      loadPage({
        title: "Client Setup",
        button: true,
        buttonText: "Add New",
        buttonIcon: "add",
      })
    );

    registerAdminHeaderButton(() => {
      window.dispatchEvent(new CustomEvent("admin:add-client-setup"));
    });

    return () => {
      clearAdminHeaderButton();
      dispatch(resetPageHeader());
    };
  }, [dispatch]);

  return (
    <Flex row>
      <Flex md={12} padding="0 !important">
        <ClientSetupGrid />
      </Flex>
    </Flex>
  );
}

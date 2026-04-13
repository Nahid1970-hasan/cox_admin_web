import { useEffect } from "react";
import { useDispatch } from "react-redux";
import { loadPage, resetPageHeader } from "../../features/page/page_slice";
import { registerAdminHeaderButton, clearAdminHeaderButton } from "../../utils/adminPageHeader";
import { ClientGrid } from "../Grid/ClientGrid";
import { Flex } from "../../components/style/Flex_styled";

export default function ClientInfo() {
  const dispatch = useDispatch();

  useEffect(() => {
    dispatch(
      loadPage({
        title: "Client Info",
        button: false,
        buttonText: "Add New",
        buttonIcon: "add",
      })
    );

    registerAdminHeaderButton(() => {
      window.dispatchEvent(new CustomEvent("admin:add-client"));
    });

    return () => {
      clearAdminHeaderButton();
      dispatch(resetPageHeader());
    };
  }, [dispatch]);

  return (
    <Flex row>
      <Flex md={12} padding="0 !important">
        <ClientGrid />
      </Flex>
    </Flex>
  );
}

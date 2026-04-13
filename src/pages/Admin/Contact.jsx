import { useEffect } from "react";
import { useDispatch } from "react-redux";
import { loadPage, resetPageHeader } from "../../features/page/page_slice";
import { registerAdminHeaderButton, clearAdminHeaderButton } from "../../utils/adminPageHeader";
import { ContactGrid } from "../Grid/ContactGrid";
import { Flex } from "../../components/style/Flex_styled";

export default function Contact() {
  const dispatch = useDispatch();

  useEffect(() => {
    dispatch(
      loadPage({
        title: "Contact",
        button: false,
        buttonText: "Add New",
        buttonIcon: "add",
      })
    );

    registerAdminHeaderButton(() => {
      window.dispatchEvent(new CustomEvent("admin:add-contact"));
    });

    return () => {
      clearAdminHeaderButton();
      dispatch(resetPageHeader());
    };
  }, [dispatch]);

  return (
    <Flex row>
      <Flex md={12} padding="0 !important">
        <ContactGrid />
      </Flex>
    </Flex>
  );
}

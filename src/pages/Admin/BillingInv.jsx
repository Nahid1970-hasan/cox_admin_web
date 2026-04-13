import { useEffect } from "react";
import { useDispatch } from "react-redux";
import { loadPage, resetPageHeader } from "../../features/page/page_slice";
import { registerAdminHeaderButton, clearAdminHeaderButton } from "../../utils/adminPageHeader";
import { InvoiceGrid } from "../Grid/InvoiceGrid";
import { Flex } from "../../components/style/Flex_styled";

export default function BillingInv() {
  const dispatch = useDispatch();

  useEffect(() => {
    dispatch(
      loadPage({
        title: "Billing & Invoices",
        button: true,
        buttonText: "Add Invoice",
        buttonIcon: "add",
      })
    );

    registerAdminHeaderButton(() => {
      window.dispatchEvent(new CustomEvent("admin:add-invoice"));
    });

    return () => {
      clearAdminHeaderButton();
      dispatch(resetPageHeader());
    };
  }, [dispatch]);

  return (
    <Flex row>
      <Flex md={12} padding="0 !important">
        <InvoiceGrid />
      </Flex>
    </Flex>
  );
}

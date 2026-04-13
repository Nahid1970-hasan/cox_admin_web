import { Formik } from "formik";
import { useEffect, useMemo, useState } from "react";
import { AlertButton, PrimaryButton } from "../../components/Button";
import { DatePickerField } from "../../components/DatePicker/DatePickerField";
import { Modal } from "../../components/Modal";
import { Input } from "../../components/style/Input_styled";
import { Label } from "../../components/style/Label";
import { Toast } from "../../components/Toast";
import { createContact, saveContact } from "../../api/contacts";
import { Flex } from "../../components/style/Flex_styled";

function getErrorMessage(err) {
  const data = err?.response?.data;
  if (!data) return err?.message || "Request failed.";
  if (typeof data === "string") return data;
  if (typeof data?.detail === "string") return data.detail;
  if (typeof data?.message === "string") return data.message;
  if (typeof data?.error === "string") return data.error;
  for (const key of Object.keys(data)) {
    const v = data[key];
    if (Array.isArray(v) && v[0]) return String(v[0]);
    if (typeof v === "string") return v;
  }
  return err?.message || "Request failed.";
}

function formatDateForInput(v) {
  if (v == null || v === "") return "";
  const s = String(v);
  return s.length >= 10 ? s.slice(0, 10) : s;
}

export function ContactModal({ add, open, setOpen = () => {}, data, onSaved }) {
  const [disabled, setDisabled] = useState(false);
  const [toast, setToast] = useState({ type: "idle", msg: "" });

  const initialValues = useMemo(
    () => ({
      contact_id: data?.contact_id ?? data?.id ?? data?.pk ?? "",
      name: data?.name ?? "",
      email: data?.email ?? "",
      message: data?.message ?? "",
      date: formatDateForInput(data?.date),
    }),
    [data]
  );

  useEffect(() => {
    if (!open) {
      setToast({ type: "idle", msg: "" });
      setDisabled(false);
    }
  }, [open]);

  const validate = (values) => {
    const errors = {};
    if (!values.name || !String(values.name).trim()) {
      errors.name = "Name is required.";
    } else if (String(values.name).length > 255) {
      errors.name = "Maximum 255 characters.";
    }
    const em = String(values.email || "").trim();
    if (!em) errors.email = "Email is required.";
    else if (em.length > 254) errors.email = "Maximum 254 characters.";
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(em)) {
      errors.email = "Enter a valid email.";
    }
    if (values.message && String(values.message).length > 10000) {
      errors.message = "Maximum 10000 characters.";
    }
    return errors;
  };

  const submitForm = async (values) => {
    setDisabled(true);
    setToast({ type: "idle", msg: "" });
    try {
      const base = {
        name: String(values.name || "").trim(),
        email: String(values.email || "").trim(),
        message: String(values.message || "").trim(),
        date: values.date || "",
      };
      if (add) {
        await createContact(base);
      } else {
        const id = values.contact_id;
        if (!id) throw new Error("Missing contact id.");
        await saveContact({ ...base, contact_id: id });
      }
      setToast({ type: "success", msg: add ? "Contact created." : "Contact saved." });
      if (typeof onSaved === "function") onSaved();
      setTimeout(() => {
        setDisabled(false);
        setOpen(false);
      }, 600);
    } catch (err) {
      setDisabled(false);
      setToast({ type: "error", msg: getErrorMessage(err) });
    }
  };

  return (
    <>
      {toast.type !== "idle" ? (
        toast.type === "error" ? (
          <Toast msg={toast.msg} color="error" />
        ) : (
          <Toast color="success" icon="task_alt" msg={toast.msg} />
        )
      ) : null}

      <Modal
        md={8}
        sm={10}
        xs={11}
        title={add ? "Add Contact" : "Edit Contact"}
        open={open}
        onClose={() => setOpen(false)}
        outsideclick
      >
        <Formik
          initialValues={initialValues}
          validate={validate}
          onSubmit={submitForm}
          enableReinitialize
        >
          {(formik) => {
            const { values, handleChange, handleSubmit, errors, touched, handleBlur, isValid, setFieldValue } = formik;
            return (
              <div style={{ padding: "6px 2px" }}>
                <form onSubmit={handleSubmit}>
                  <Flex row>
                    <Flex md={6} padding="0 10px 0 0 !important">
                      <label htmlFor="contact_name">Name</label>
                      <Input
                        type="text"
                        name="name"
                        id="contact_name"
                        value={values.name || ""}
                        onChange={handleChange}
                        onBlur={handleBlur}
                      />
                      {errors.name && touched.name ? <Label>{errors.name}</Label> : null}

                      <label htmlFor="contact_email">Email</label>
                      <Input
                        type="text"
                        name="email"
                        id="contact_email"
                        value={values.email || ""}
                        onChange={handleChange}
                        onBlur={handleBlur}
                      />
                      {errors.email && touched.email ? <Label>{errors.email}</Label> : null}

                      <label htmlFor="contact_date">Date</label>
                      <DatePickerField
                        name="date"
                        id="contact_date"
                        value={values.date || ""}
                        onChange={(ymd) => setFieldValue("date", ymd)}
                        onBlur={handleBlur}
                      />
                    </Flex>
                    <Flex md={6} padding="0 0 0 10px !important">
                      <label htmlFor="contact_message">Message</label>
                      <Input
                        as="textarea"
                        name="message"
                        id="contact_message"
                        value={values.message || ""}
                        onChange={handleChange}
                        onBlur={handleBlur}
                        height="120px"
                      />
                      {errors.message && touched.message ? <Label>{errors.message}</Label> : null}
                    </Flex>
                  </Flex>

                  <div
                    style={{
                      display: "flex",
                      justifyContent: "flex-end",
                      gap: 10,
                      marginTop: 16,
                      paddingTop: 12,
                      borderTop: "1px solid rgba(0,0,0,0.08)",
                    }}
                  >
                    <AlertButton type="button" onClick={() => setOpen(false)} disabled={disabled}>
                      Cancel
                    </AlertButton>
                    <PrimaryButton type="submit" color="primary" disabled={!isValid || disabled}>
                      {add ? "Create" : "Save"}
                    </PrimaryButton>
                  </div>
                </form>
              </div>
            );
          }}
        </Formik>
      </Modal>
    </>
  );
}

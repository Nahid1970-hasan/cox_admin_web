import { Formik } from "formik";
import { useEffect, useMemo, useState } from "react";
import { AlertButton, PrimaryButton } from "../../components/Button";
import { DatePickerField } from "../../components/DatePicker/DatePickerField";
import { Modal } from "../../components/Modal";
import { CardHeaderButton } from "../../components/style/Card_styled";
import { Input } from "../../components/style/Input_styled";
import { Label } from "../../components/style/Label";
import { Toast } from "../../components/Toast";
import { createClientSetup, updateClientSetup } from "../../api/clientsSetup";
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

/** Digits only, max 11 — for display + validation. */
function normalizePhoneDigits(v) {
    if (v == null || v === "") return "";
    return String(v).replace(/\D/g, "").slice(0, 11);
}

export function ClientSetupModal({ add, open, setOpen = () => { }, data, onSaved }) {
    const [disabled, setDisabled] = useState(false);
    const [toast, setToast] = useState({ type: "idle", msg: "" });

    const initialValues = useMemo(
        () => ({
            client_id: data?.client_id ?? data?.id ?? data?.pk ?? "",
            client_name: data?.client_name ?? "",
            email: data?.email ?? "",
            phone_number: normalizePhoneDigits(data?.phone_number),
            client_company_name: data?.client_company_name ?? "",
            address: data?.address ?? "",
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
        const name = String(values.client_name ?? "").trim();
        const emailStr = String(values.email ?? "").trim();

        if (add) {
            if (!name) errors.client_name = "Client name is required.";
            else if (name.length > 255) errors.client_name = "Client name must be at most 255 characters.";
        } else {
            if (!name) errors.client_name = "Client name is missing.";
            else if (name.length > 255) errors.client_name = "Client name must be at most 255 characters.";
        }

        if (add) {
            if (!emailStr) errors.email = "Email is required.";
            else if (emailStr.length > 254) errors.email = "Email must be at most 254 characters.";
            else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailStr)) {
                errors.email = "Enter a valid email (example: contact@company.com).";
            }
        } else {
            if (!emailStr) errors.email = "Email is missing.";
            else if (emailStr.length > 254) errors.email = "Email must be at most 254 characters.";
            else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailStr)) {
                errors.email = "Enter a valid email (example: contact@company.com).";
            }
        }

        const phone = String(values.phone_number ?? "").trim();
        if (!/^\d{11}$/.test(phone)) {
            errors.phone_number = "Enter a valid phone number.";
        }

        const company = String(values.client_company_name ?? "").trim();
        if (company.length > 255) {
            errors.client_company_name = "Company name must be at most 255 characters.";
        }

        const addr = String(values.address ?? "").trim();
        if (addr.length > 500) {
            errors.address = "Address must be at most 500 characters.";
        }

        const dateStr = String(values.date ?? "").trim();
        if (dateStr && !/^\d{4}-\d{2}-\d{2}$/.test(dateStr)) {
            errors.date = "Use a valid date in YYYY-MM-DD format.";
        }

        return errors;
    };

    const submitForm = async (values) => {
        setDisabled(true);
        setToast({ type: "idle", msg: "" });
        try {
            const payload = {
                client_name: String(values.client_name || "").trim(),
                email: String(values.email || "").trim(),
                phone_number: normalizePhoneDigits(values.phone_number),
                client_company_name: String(values.client_company_name || "").trim(),
                address: String(values.address || "").trim(),
                date: values.date || "",
            };
            if (add) {
                await createClientSetup(payload);
            } else {
                const clientId = values.client_id;
                if (!clientId) throw new Error("Missing client id.");
                await updateClientSetup(clientId, payload);
            }
            setToast({ type: "success", msg: add ? "Client created." : "Client updated." });
            if (typeof onSaved === "function") onSaved();
            setTimeout(() => {
                setDisabled(false);
                setOpen(false);
            }, 700);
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
                md={4}
                sm={10}
                xs={11}
                title={add ? "Add Client" : "Update Client"}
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
                        const {
                            values,
                            handleChange,
                            handleSubmit,
                            errors,
                            touched,
                            handleBlur,
                            isValid,
                            dirty,
                            resetForm,
                            setFieldValue,
                            setFieldTouched,
                        } = formik;
                        return (
                            <div className="container">
                                <form onSubmit={handleSubmit}>
                                    <CardHeaderButton>
                                        <AlertButton type="reset" onClick={resetForm}>
                                            Reset
                                        </AlertButton>
                                        <PrimaryButton
                                            type="submit"
                                            className={!(dirty && isValid) ? "disabled-btn" : ""}
                                            disabled={!(dirty && isValid) || disabled}
                                        >
                                            Submit
                                        </PrimaryButton>
                                    </CardHeaderButton>

                                    <Flex row>
                                        <Flex md={12} padding="0 5px 0 0 !important">
                                            <label htmlFor="cs_client_name">Client name</label>
                                            <Input
                                                type="text"
                                                name="client_name"
                                                id="cs_client_name"
                                                placeholder="Acme Ltd"
                                                value={values.client_name || ""}
                                                readOnly={!add}
                                                title={
                                                    add
                                                        ? undefined
                                                        : "Client name cannot be changed when updating a client."
                                                }
                                                style={
                                                    !add
                                                        ? { opacity: 0.9, cursor: "not-allowed", background: "#f0f2f1" }
                                                        : undefined
                                                }
                                                onChange={handleChange}
                                                onBlur={handleBlur}
                                            />
                                            {errors.client_name && touched.client_name ? (
                                                <Label>{errors.client_name}</Label>
                                            ) : null}

                                            <label htmlFor="cs_email">Email</label>
                                            <Input
                                                type="text"
                                                name="email"
                                                id="cs_email"
                                                placeholder="contact@example.com"
                                                value={values.email || ""}
                                                readOnly={!add}
                                                title={
                                                    add
                                                        ? undefined
                                                        : "Email cannot be changed when updating a client."
                                                }
                                                style={
                                                    !add
                                                        ? { opacity: 0.9, cursor: "not-allowed", background: "#f0f2f1" }
                                                        : undefined
                                                }
                                                onChange={handleChange}
                                                onBlur={handleBlur}
                                            />
                                            {errors.email && touched.email ? <Label>{errors.email}</Label> : null}

                                            <label htmlFor="cs_phone">Phone number (exactly 11 digits)</label>
                                            <Input
                                                type="text"
                                                inputMode="numeric"
                                                name="phone_number"
                                                id="cs_phone"
                                                placeholder="e.g. 01712345678"
                                                autoComplete="tel"
                                                maxLength={11}
                                                value={values.phone_number || ""}
                                                onChange={(e) => {
                                                    const digits = e.target.value.replace(/\D/g, "").slice(0, 11);
                                                    setFieldValue("phone_number", digits);
                                                    setFieldTouched("phone_number", true, false);
                                                }}
                                                onBlur={handleBlur}
                                            />
                                            {errors.phone_number && touched.phone_number ? <Label>{errors.phone_number}</Label> : null}

                                            <label htmlFor="cs_company">Company name</label>
                                            <Input
                                                type="text"
                                                name="client_company_name"
                                                id="cs_company"
                                                placeholder="Acme Holdings"
                                                value={values.client_company_name || ""}
                                                onChange={handleChange}
                                                onBlur={handleBlur}
                                            />
                                            {errors.client_company_name && touched.client_company_name ? (
                                                <Label>{errors.client_company_name}</Label>
                                            ) : null}

                                            <label htmlFor="cs_address">Address</label>
                                            <Input
                                                type="text"
                                                name="address"
                                                id="cs_address"
                                                placeholder="123 Main St"
                                                value={values.address || ""}
                                                onChange={handleChange}
                                                onBlur={handleBlur}
                                            />
                                            {errors.address && touched.address ? <Label>{errors.address}</Label> : null}

                                            <label htmlFor="cs_date">Date</label>
                                            <DatePickerField
                                                name="date"
                                                id="cs_date"
                                                value={values.date || ""}
                                                onChange={(ymd) => {
                                                    setFieldValue("date", ymd);
                                                    setFieldTouched("date", true, false);
                                                }}
                                                onBlur={handleBlur}
                                            />
                                            {errors.date && touched.date ? <Label>{errors.date}</Label> : null}
                                        </Flex>

                                    </Flex>
                                </form>
                            </div>
                        );
                    }}
                </Formik>
            </Modal>
        </>
    );
}

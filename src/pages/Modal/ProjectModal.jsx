import { Formik } from "formik";
import { useEffect, useMemo, useState } from "react";
import { AlertButton, PrimaryButton } from "../../components/Button";
import { DatePickerField } from "../../components/DatePicker/DatePickerField";
import { Modal } from "../../components/Modal";
import { CardHeaderButton } from "../../components/style/Card_styled";
import { Input } from "../../components/style/Input_styled";
import { Label } from "../../components/style/Label";
import { Select } from "../../components/style/Select_styled";
import { Toast } from "../../components/Toast";
import { createProject, patchProject } from "../../api/projects";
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

function statusToFormValue(data) {
  const s = data?.status ?? data?.project_status ?? "active";
  if (s != null && typeof s === "object" && s.label != null) {
    return String(s.label).trim().toLowerCase() || "active";
  }
  return String(s || "active")
    .trim()
    .toLowerCase() || "active";
}

function formatDateForInput(v) {
  if (v == null || v === "") return "";
  const s = String(v);
  return s.length >= 10 ? s.slice(0, 10) : s;
}

function imageFileToUrl(data) {
  if (!data) return "";
  if (typeof data === "string") return data;
  if (typeof data === "object" && data.url) return data.url;
  return "";
}

export const ProjectModal = ({ add, open, setOpen = () => { }, data, onSaved }) => {
  const [disabled, setDisabled] = useState(false);
  const [toast, setToast] = useState({ type: "idle", msg: "" });

  const initialValues = useMemo(
    () => ({
      project_id: data?.project_id ?? data?.id ?? data?.pk ?? "",
      project_name: data?.project_name ?? data?.name ?? data?.title ?? "",
      date: formatDateForInput(data?.date),
      project_details: data?.project_details ?? data?.description ?? "",
      project_link: data?.project_link ?? "",
      img_url: data?.img_url ?? "",
      image_file: null,
      status: statusToFormValue(data),
    }),
    [data]
  );

  const existingImageHref = useMemo(() => {
    const fromUrl = (data?.img_url || "").trim();
    const fromFile = imageFileToUrl(data?.image_file);
    const base = (import.meta.env.VITE_API_BASE_URL || "http://127.0.0.1:8000").replace(/\/$/, "");
    const path = (fromUrl || fromFile).trim();
    if (!path) return "";
    if (/^https?:\/\//i.test(path)) return path;
    return `${base}${path.startsWith("/") ? "" : "/"}${path}`;
  }, [data]);

  useEffect(() => {
    if (!open) {
      setToast({ type: "idle", msg: "" });
      setDisabled(false);
    }
  }, [open]);

  const validate = (values) => {
    const errors = {};

    if (!values.project_name || !String(values.project_name).trim()) {
      errors.project_name = "Project name required";
    } else if (String(values.project_name).length > 255) {
      errors.project_name = "Maximum 255 characters";
    }

    if (values.project_details && String(values.project_details).length > 10000) {
      errors.project_details = "Maximum 10000 characters";
    }

    if (values.project_link && String(values.project_link).length > 500) {
      errors.project_link = "Maximum 500 characters";
    }
    if (values.img_url && String(values.img_url).length > 500) {
      errors.img_url = "Maximum 500 characters";
    }

    if (!values.status || values.status === "DEFAULT") errors.status = "Please select status";

    return errors;
  };

  const submitForm = async (values) => {
    setDisabled(true);
    setToast({ type: "idle", msg: "" });

    try {
      const payload = {
        project_name: String(values.project_name || "").trim(),
        date: values.date || "",
        project_details: values.project_details || "",
        project_link: values.project_link || "",
        img_url: values.img_url || "",
        status: values.status,
      };
      if (values.image_file instanceof File) {
        payload.image_file = values.image_file;
      }

      if (add) {
        await createProject(payload);
      } else {
        const projectId = values.project_id;
        if (!projectId) throw new Error("Missing project id.");
        await patchProject(projectId, payload);
      }

      setToast({ type: "success", msg: add ? "Project created." : "Project updated." });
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
        md={6}
        sm={8}
        xs={10}
        title={add ? "Add Project" : "Update Project"}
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

                  {!add ? (

                    <>
                      <label htmlFor="project_id">Project ID</label>
                      <Input
                        type="text"
                        name="project_id"
                        id="project_id"
                        value={values.project_id || ""}
                        disabled
                        style={{ opacity: 0.85 }}
                      />
                    </>
                  ) : null}
                  <Flex row>
                    <Flex md={6} padding="0 5px 0 0 !important">
                      <label htmlFor="project_name">Project name</label>
                      <Input
                        type="text"
                        name="project_name"
                        id="project_name"
                        placeholder="Project name"
                        value={values.project_name || ""}
                        onChange={handleChange}
                        onBlur={handleBlur}
                      />
                      {errors.project_name && touched.project_name ? (
                        <Label>{errors.project_name}</Label>
                      ) : null}

                      <label htmlFor="project_link">Project link</label>
                      <Input
                        type="url"
                        name="project_link"
                        id="project_link"
                        placeholder="https://…"
                        value={values.project_link || ""}
                        onChange={handleChange}
                        onBlur={handleBlur}
                      />
                      {errors.project_link && touched.project_link ? <Label>{errors.project_link}</Label> : null}
                      <label htmlFor="image_file">Image file</label>
                      <Input
                        type="file"
                        name="image_file"
                        id="image_file"
                        accept="image/*"
                        onChange={(e) => {
                          const f = e.target.files?.[0];
                          setFieldValue("image_file", f || null);
                        }}
                        onBlur={handleBlur}
                      />
                      {!add && existingImageHref ? (
                        <p style={{ marginTop: "0.35rem", fontSize: "0.875rem", opacity: 0.9 }}>
                          Current file / preview:{" "}
                          <a href={existingImageHref} target="_blank" rel="noopener noreferrer">
                            open
                          </a>
                        </p>
                      ) : null}
                    </Flex>
                    <Flex md={6} padding="0 0 0 5px !important">
                      <label htmlFor="date">Date</label>
                      <DatePickerField
                        name="date"
                        id="date"
                        value={values.date || ""}
                        onChange={(ymd) => setFieldValue("date", ymd)}
                        onBlur={handleBlur}
                      />

                      {/* <label htmlFor="img_url">Image URL</label>
                      <Input
                        type="url"
                        name="img_url"
                        id="img_url"
                        placeholder="https://…"
                        value={values.img_url || ""}
                        onChange={handleChange}
                        onBlur={handleBlur}
                      />
                      {errors.img_url && touched.img_url ? <Label>{errors.img_url}</Label> : null} */}
                      <label htmlFor="status">Status</label>
                      <Select
                        name="status"
                        id="status"
                        onChange={handleChange}
                        onBlur={handleBlur}
                        value={values.status || "DEFAULT"}
                      >
                        <option disabled value="DEFAULT">
                          --Select status
                        </option>
                        <option value="incoming">Incoming</option>
                        <option value="ongoing">Ongoing</option>
                        <option value="completed">Completed</option>
                      </Select>
                      {errors.status && touched.status ? <Label>{errors.status}</Label> : null}
                      <label htmlFor="project_details">Project details</label>
                  <Input
                    as="textarea"
                    name="project_details"
                    id="project_details"
                    placeholder="Details"
                    value={values.project_details || ""}
                    onChange={handleChange}
                    onBlur={handleBlur}
                    height="90px"
                  />
                  {errors.project_details && touched.project_details ? (
                    <Label>{errors.project_details}</Label>
                  ) : null}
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
};

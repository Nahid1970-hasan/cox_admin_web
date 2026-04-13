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
import { createBlog, patchBlog } from "../../api/blogs";
import { Flex } from "../../components/style/Flex_styled";
import { absoluteMediaUrl, extractBlogImagePaths } from "../../utils/blogMedia";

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

const BLOG_STATUSES = ["incoming", "ongoing", "completed"];

function statusToFormValue(data) {
  const s = data?.status ?? "incoming";
  let raw;
  if (s != null && typeof s === "object" && s.label != null) {
    raw = String(s.label).trim().toLowerCase() || "incoming";
  } else {
    raw = String(s || "incoming").trim().toLowerCase() || "incoming";
  }
  return BLOG_STATUSES.includes(raw) ? raw : "incoming";
}

function formatDateForInput(v) {
  if (v == null || v === "") return "";
  const s = String(v);
  return s.length >= 10 ? s.slice(0, 10) : s;
}

export const BlogsModal = ({ add, open, setOpen = () => { }, data, onSaved }) => {
  const [disabled, setDisabled] = useState(false);
  const [toast, setToast] = useState({ type: "idle", msg: "" });

  const initialValues = useMemo(() => {
    const { imgUrlRaw } = extractBlogImagePaths(data || {});
    return {
      blog_id: data?.blog_id ?? data?.id ?? data?.pk ?? "",
      blog_title: data?.blog_title ?? data?.name ?? data?.title ?? "",
      date: formatDateForInput(data?.date),
      blog_content: data?.blog_content ?? data?.description ?? "",
      blog_link: data?.blog_link ?? "",
      img_url: imgUrlRaw,
      image_file: null,
      status: statusToFormValue(data),
    };
  }, [data]);

  const existingImageHref = useMemo(() => {
    const { imgUrlRaw, fileRaw } = extractBlogImagePaths(data || {});
    const path = (imgUrlRaw || fileRaw).trim();
    if (!path) return "";
    return absoluteMediaUrl(path);
  }, [data]);

  useEffect(() => {
    if (!open) {
      setToast({ type: "idle", msg: "" });
      setDisabled(false);
    }
  }, [open]);

  const validate = (values) => {
    const errors = {};

    if (!values.blog_title || !String(values.blog_title).trim()) {
      errors.blog_title = "Blog title required";
    } else if (String(values.blog_title).length > 255) {
      errors.blog_title = "Maximum 255 characters";
    }

    if (values.blog_content && String(values.blog_content).length > 10000) {
      errors.blog_content = "Maximum 10000 characters";
    }

    if (values.blog_link && String(values.blog_link).length > 500) {
      errors.blog_link = "Maximum 500 characters";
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
        blog_title: String(values.blog_title || "").trim(),
        date: values.date || "",
        blog_content: values.blog_content || "",
        blog_link: values.blog_link || "",
        status: values.status,
      };
      const urlTrim = String(values.img_url || "").trim();
      if (urlTrim) payload.img_url = urlTrim;
      if (values.image_file instanceof File) {
        payload.image_file = values.image_file;
      }

      if (add) {
        await createBlog(payload);
      } else {
        const blogId = values.blog_id;
        if (!blogId) throw new Error("Missing blog id.");
        await patchBlog(blogId, payload);
      }

      setToast({ type: "success", msg: add ? "Blog created successfully." : "Blog updated successfully." });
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
        title={add ? "Add Blog" : "Update Blog"}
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
                      className={!isValid ? "disabled-btn" : ""}
                      disabled={!isValid || disabled}
                    >
                      Submit
                    </PrimaryButton>
                  </CardHeaderButton>

                  <Flex row>
                    <Flex md={6} padding="0 5px 0 0 !important">
                      <label htmlFor="blog_title">Blog title</label>
                      <Input
                        type="text"
                        name="blog_title"
                        id="blog_title"
                        placeholder="Blog title"
                        value={values.blog_title || ""}
                        onChange={handleChange}
                        onBlur={handleBlur}
                      />
                      {errors.blog_title && touched.blog_title ? (
                        <Label>{errors.blog_title}</Label>
                      ) : null}

                      <label htmlFor="blog_link">Blog link</label>
                      <Input
                        type="text"
                        name="blog_link"
                        id="blog_link"
                        placeholder="https://… or relative path"
                        value={values.blog_link || ""}
                        onChange={handleChange}
                        onBlur={handleBlur}
                      />
                      {errors.blog_link && touched.blog_link ? <Label>{errors.blog_link}</Label> : null}
                      <label htmlFor="image_file">Image file</label>
                      <Input
                        key={`image-file-${values.blog_id || "new"}-${open ? "1" : "0"}`}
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
                      {(() => {
                        const urlTrim = String(values.img_url || "").trim();
                        const previewSrc = urlTrim
                          ? absoluteMediaUrl(urlTrim)
                          : !add
                            ? existingImageHref
                            : "";
                        if (!previewSrc) return null;
                        return (
                        <div style={{ marginTop: "0.5rem" }}>
                          <p style={{ margin: "0 0 0.35rem", fontSize: "0.875rem", opacity: 0.9 }}>
                            {urlTrim ? "Preview (from URL)" : "Current image:"}{" "}
                            <a href={previewSrc} target="_blank" rel="noopener noreferrer">
                              open full size
                            </a>
                          </p>
                          <img
                            src={previewSrc}
                            alt=""
                            style={{
                              maxWidth: "100%",
                              maxHeight: 140,
                              objectFit: "contain",
                              borderRadius: 8,
                              border: "1px solid rgba(0,0,0,0.08)",
                            }}
                          />
                        </div>
                        );
                      })()}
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

                      <label htmlFor="img_url">Image URL (optional)</label>
                      <Input
                        type="text"
                        name="img_url"
                        id="img_url"
                        placeholder="https://…, /media/…, or blog_images/…"
                        value={values.img_url || ""}
                        onChange={handleChange}
                        onBlur={handleBlur}
                      />
                      {errors.img_url && touched.img_url ? <Label>{errors.img_url}</Label> : null}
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
                      <label htmlFor="blog_content">Blog content</label>
                  <Input
                    as="textarea"
                    name="blog_content"
                    id="blog_content"
                    placeholder="Content"
                    value={values.blog_content || ""}
                    onChange={handleChange}
                    onBlur={handleBlur}
                    height="90px"
                  />
                  {errors.blog_content && touched.blog_content ? (
                    <Label>{errors.blog_content}</Label>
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

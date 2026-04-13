import { Formik } from "formik";
import { useEffect, useMemo, useState } from "react";
import { AlertButton, PrimaryButton } from "../../components/Button";
import { Modal } from "../../components/Modal";
import { CardHeaderButton } from "../../components/style/Card_styled";
import { Input } from "../../components/style/Input_styled";
import { Label } from "../../components/style/Label";
import { Select } from "../../components/style/Select_styled";
import { Toast } from "../../components/Toast";
import { createUser, patchUser, updateUserRole } from "../../api/users";

function statusToFormValue(data) {
  const s = data?.status;
  if (typeof s === "string") {
    const t = s.trim().toLowerCase();
    if (t === "active" || t === "inactive") return t;
  }
  if (s != null && typeof s === "object" && s.label != null) {
    const t = String(s.label).trim().toLowerCase();
    if (t === "active" || t === "inactive") return t;
  }
  if (data?.is_active === true || data?.is_active === 1) return "active";
  if (data?.is_active === false || data?.is_active === 0) return "inactive";
  if (data?.active === true) return "active";
  if (data?.active === false) return "inactive";
  return "active";
}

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

export const UserModal = ({ add, open, setOpen = () => {}, data, onSaved }) => {
  const [disabled, setDisabled] = useState(false);
  const [toast, setToast] = useState({ type: "idle", msg: "" });

  const initialValues = useMemo(
    () => ({
      id: data?.id ?? data?.pk ?? data?.user_id ?? "",
      username: data?.username ?? data?.name ?? "",
      email: data?.email ?? "",
      password: "",
      role: data?.role ?? "",
      status: statusToFormValue(data),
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

    if (!values.username) errors.username = "Username required";
    else if (values.username.length > 150) errors.username = "Maximum 150 characters are allowed";

    if (!values.email) errors.email = "Email required";
    else if (values.email.length > 254) errors.email = "Maximum 254 characters are allowed";

    if (add) {
      if (!values.password) errors.password = "Password required";
      else if (values.password.length < 4) errors.password = "Password too short";
    }

    if (!values.role || values.role === "DEFAULT") errors.role = "Role required";
    else if (values.role.length > 50) errors.role = "Maximum 50 characters are allowed";

    if (values.status !== "active" && values.status !== "inactive") {
      errors.status = "Please select status";
    }

    return errors;
  };

  const submitForm = async (values) => {
    setDisabled(true);
    setToast({ type: "idle", msg: "" });

    try {
      if (add) {
        await createUser({
          username: (values.username || "").trim(),
          email: (values.email || "").trim(),
          password: values.password,
          role: values.role,
          status: values.status,
        });
      } else {
        const pk = values.id;
        if (!pk) throw new Error("Missing user id.");

        const patchPayload = {
          username: (values.username || "").trim(),
          email: (values.email || "").trim(),
          status: values.status,
        };
        if (values.password) patchPayload.password = values.password;
        await patchUser(pk, patchPayload);

        const prevRole = (data?.role ?? "").toString();
        const nextRole = (values.role ?? "").toString();
        if (nextRole && nextRole !== prevRole) {
          await updateUserRole(pk, nextRole);
        }
      }

      setToast({ type: "success", msg: add ? "User created successfully." : "User updated successfully." });
      if (typeof onSaved === "function") await Promise.resolve(onSaved());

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
        sm={6}
        xs={10}
        title={add ? "Add User" : "Update User"}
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
            const { values, handleChange, handleSubmit, errors, touched, handleBlur, isValid, dirty, resetForm } =
              formik;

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

                  <label htmlFor="username">Username</label>
                  <Input
                    type="text"
                    name="username"
                    placeholder="Type username"
                    value={values.username || ""}
                    onChange={handleChange}
                    onBlur={handleBlur}
                  />
                  {errors.username && touched.username ? <Label>{errors.username}</Label> : null}

                  <label htmlFor="email">Email</label>
                  <Input
                    type="text"
                    name="email"
                    placeholder="Type email"
                    value={values.email || ""}
                    onChange={handleChange}
                    onBlur={handleBlur}
                  />
                  {errors.email && touched.email ? <Label>{errors.email}</Label> : null}

                  <label htmlFor="password">{add ? "Password" : "Password (optional)"}</label>
                  <Input
                    type="password"
                    name="password"
                    placeholder={add ? "Type password" : "Leave blank to keep unchanged"}
                    value={values.password || ""}
                    onChange={handleChange}
                    onBlur={handleBlur}
                  />
                  {errors.password && touched.password ? <Label>{errors.password}</Label> : null}

                  <label htmlFor="role">Role</label>
                  <Select name="role" onChange={handleChange} onBlur={handleBlur} value={values.role || "DEFAULT"}>
                    <option disabled value="DEFAULT">
                      --Select Role
                    </option>
                    <option value="admin">Admin</option>
                    <option value="superadmin">Super Admin</option>
                    <option value="user">User</option>
                  </Select>
                  {errors.role && touched.role ? <Label>{errors.role}</Label> : null}

                  <label htmlFor="status">Status</label>
                  <Select name="status" id="status" onChange={handleChange} onBlur={handleBlur} value={values.status || "active"}>
                    <option value="active">Active</option>
                    <option value="inactive">Inactive</option>
                  </Select>
                  {errors.status && touched.status ? <Label>{errors.status}</Label> : null}
                </form>
              </div>
            );
          }}
        </Formik>
      </Modal>
    </>
  );
};


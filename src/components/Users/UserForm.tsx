import { Formik, Form, Field, ErrorMessage } from "formik";
import * as Yup from "yup";
import type { User, UserFormData } from "@/types/user";

interface UserFormProps {
  user?: User | null;
  onSubmit: (data: UserFormData) => void;
  onCancel: () => void;
  loading?: boolean;
}

const validationSchema = Yup.object({
  name: Yup.string().required("Name is required"),
  username: Yup.string().required("Username is required"),
  email: Yup.string()
    .email("Invalid email format")
    .required("Email is required"),
  phone: Yup.string().required("Phone is required"),
  city: Yup.string().required("City is required"),
  website: Yup.string().url("Invalid URL").nullable(),
  street: Yup.string().nullable(),
  companyName: Yup.string().nullable(),
});

const UserForm = ({
  user,
  onSubmit,
  onCancel,
  loading = false,
}: UserFormProps) => {
  const initialValues: UserFormData = {
    name: user?.name ?? "",
    username: user?.username ?? "",
    email: user?.email ?? "",
    phone: user?.phone ?? "",
    website: user?.website ?? "",
    street: user?.address?.street ?? "",
    city: user?.address?.city ?? "",
    companyName: user?.company?.name ?? "",
  };

  return (
    <Formik
      initialValues={initialValues}
      validationSchema={validationSchema}
      onSubmit={(values) => onSubmit(values)}
      enableReinitialize
    >
      {({ isSubmitting, dirty }) => (
        <Form className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Name */}
            <div>
              <label className="label">Full Name *</label>
              <Field name="name" className="input-field" />
              <ErrorMessage
                name="name"
                component="p"
                className="text-red-500"
              />
            </div>

            {/* Username */}
            <div>
              <label className="label">Username *</label>
              <Field name="username" className="input-field" />
              <ErrorMessage
                name="username"
                component="p"
                className="text-red-500"
              />
            </div>

            {/* Email */}
            <div>
              <label className="label">Email *</label>
              <Field name="email" type="email" className="input-field" />
              <ErrorMessage
                name="email"
                component="p"
                className="text-red-500"
              />
            </div>

            {/* Phone */}
            <div>
              <label className="label">Phone *</label>
              <Field name="phone" className="input-field" />
              <ErrorMessage
                name="phone"
                component="p"
                className="text-red-500"
              />
            </div>

            {/* Website */}
            <div>
              <label className="label">Website</label>
              <Field name="website" className="input-field" />
              <ErrorMessage
                name="website"
                component="p"
                className="text-red-500"
              />
            </div>

            {/* Street */}
            <div>
              <label className="label">Street</label>
              <Field name="street" className="input-field" />
            </div>

            {/* City */}
            <div>
              <label className="label">City *</label>
              <Field name="city" className="input-field" />
              <ErrorMessage
                name="city"
                component="p"
                className="text-red-500"
              />
            </div>

            {/* Company */}
            <div className="md:col-span-2">
              <label className="label">Company Name</label>
              <Field name="companyName" className="input-field" />
            </div>
          </div>

          {/* Actions */}
          <div className="flex justify-end gap-3 pt-6 border-t">
            <button
              type="button"
              onClick={onCancel}
              className="btn-secondary"
              disabled={loading}
            >
              Cancel
            </button>
            <button
              type="submit"
              className="btn-primary"
              disabled={loading || isSubmitting || !dirty}
            >
              {loading ? "Saving..." : user ? "Update User" : "Create User"}
            </button>
          </div>
        </Form>
      )}
    </Formik>
  );
};

export default UserForm;

import React from "react";
import { useFormik } from "formik";
import * as Yup from "yup";

const From2 = () => {
  const formik = useFormik({
    initialValues: {
      name: "",
      email: "",
      password: "",
    },
    validationSchema: Yup.object({
      name: Yup.string().min(4, "name must be at last 4 words").required(),
      email: Yup.string().email("invalid email").required(),
      password: Yup.string()
        .min(6, "Password must be at last 6 words")
        .required()
    }),

    onSubmit: (e) => {
      console.log(e);
      formik.resetForm();
    },
  });

  return (
    <div>
      <form action="" onSubmit={formik.handleSubmit}>
        <h1>Registration Page</h1>
        <div>
          <label name="name">Name: </label>
          <input
            type="text"
            name="name"
            value={formik.values.name}
            onChange={formik.handleChange}
          />
        </div>
        <p>{formik.touched.name && formik.errors.name}</p>
        <div>
          <label name="name">Email: </label>
          <input
            type="email"
            name="email"
            value={formik.values.email}
            onChange={formik.handleChange}
          />
        </div>
        <p>{formik.touched.email && formik.errors.email}</p>
        <div>
          <label name="password">Password: </label>
          <input
            type="password"
            name="password"
            value={formik.values.password}
            onChange={formik.handleChange}
          />
        </div>
        <p>{formik.touched.password && formik.errors.password}</p>
        <div>
          <button type="submit">Submit</button>
        </div>
      </form>
    </div>
  );
};

export default From2;

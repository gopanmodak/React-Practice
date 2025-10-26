import React from "react";
import * as Yup from "yup";
import { useFormik } from "formik";

const Form5 = () => {
  const formik = useFormik({
    initialValues: {
      name: "",
      email: "",
      password: "",
    },

    validationSchema: Yup.object({
      name: Yup.string()
        .min(3, "Name mus be at least 3 characters long")
        .required(),
      email: Yup.string().email().required().email("Invalid email address"),
      password: Yup.string()
        .required()
        .min(6, "Password mus be at least 6 characters long"),
    }),
    onSubmit: (values) => {
      console.log(values);

      formik.resetForm();
    },
  });

  return (
    <div>
      <form onSubmit={formik.handleSubmit}>
        <div>
          <label htmlFor="name">Name: </label>
          <input
            type="text"
            name="name"
            id="name"
            value={formik.values.name}
            onChange={formik.handleChange}
          />
        </div>
        <span>{ formik.touched.name && formik.errors.name}</span>
        <div>
          <label htmlFor="email">Email: </label>
          <input
            type="email"
            name="email"
            id="email"
            value={formik.values.email}
            onChange={formik.handleChange}
          />
        </div>
        <span>{formik.touched.email && formik.errors.email}</span>
        <div>
          <label htmlFor="password">Password: </label>
          <input
            type="password"
            name="password"
            id="password"
            value={formik.values.password}
            onChange={formik.handleChange}
          />
        </div>
        <span>
            {formik.touched.password && formik.errors.password}
        </span>
        <div>
          <button type="submit">Submit</button>
        </div>
      </form>
    </div>
  );
};

export default Form5;

import React from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useFormik } from 'formik';
import * as Yup from 'yup';
import { savePersonalProfile, setStep } from '../redux/actions';
import { RootState } from '../redux/store';

const Step1Profile: React.FC = () => {
  const dispatch = useDispatch();
  const savedProfile = useSelector((state: RootState) => state.personalProfile);

  const formik = useFormik({
    initialValues: {
      name: savedProfile.name,
      age: savedProfile.age,
      email: savedProfile.email,
      profilePicture: savedProfile.profilePicture,
    },
    validationSchema: Yup.object({
      name: Yup.string().required('Name is required'),
      age: Yup.number()
        .typeError('Age must be a number')
        .min(1, 'Age must be positive')
        .required('Age is required'),
      email: Yup.string().email('Invalid email').required('Email is required'),
    }),
    onSubmit: (values) => {
      dispatch(savePersonalProfile(values));
      dispatch(setStep(2));
    },
  });

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        formik.setFieldValue('profilePicture', reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  return (
    <div style={styles.wrapper}>
      <h2>Step 1: Personal Profile</h2>
      <form onSubmit={formik.handleSubmit}>
        <div style={styles.field}>
          <label style={styles.label}>Full Name</label>
          <input
            name="name"
            value={formik.values.name}
            onChange={formik.handleChange}
            onBlur={formik.handleBlur}
            style={styles.input}
            placeholder="John Doe"
          />
          {formik.touched.name && formik.errors.name && (
            <span style={styles.error}>{formik.errors.name}</span>
          )}
        </div>

        <div style={styles.field}>
          <label style={styles.label}>Age</label>
          <input
            name="age"
            value={formik.values.age}
            onChange={formik.handleChange}
            onBlur={formik.handleBlur}
            style={styles.input}
            placeholder="25"
          />
          {formik.touched.age && formik.errors.age && (
            <span style={styles.error}>{formik.errors.age}</span>
          )}
        </div>

        <div style={styles.field}>
          <label style={styles.label}>Email</label>
          <input
            name="email"
            type="email"
            value={formik.values.email}
            onChange={formik.handleChange}
            onBlur={formik.handleBlur}
            style={styles.input}
            placeholder="john@example.com"
          />
          {formik.touched.email && formik.errors.email && (
            <span style={styles.error}>{formik.errors.email}</span>
          )}
        </div>

        <div style={styles.field}>
          <label style={styles.label}>Profile Picture</label>
          <input type="file" accept="image/*" onChange={handleImageChange} />
          {formik.values.profilePicture && (
            <img
              src={formik.values.profilePicture}
              alt="preview"
              style={styles.preview}
            />
          )}
        </div>

        <button type="submit" style={styles.button}>
          Next
        </button>
      </form>
    </div>
  );
};

const styles: { [key: string]: React.CSSProperties } = {
  wrapper: { padding: '20px 0' },
  field: { marginBottom: '16px' },
  label: { display: 'block', marginBottom: '6px', fontWeight: 500, fontSize: '14px' },
  input: {
    width: '100%',
    padding: '8px 12px',
    border: '1px solid #ccc',
    borderRadius: '4px',
    fontSize: '14px',
    boxSizing: 'border-box',
  },
  error: { color: 'red', fontSize: '12px', marginTop: '4px', display: 'block' },
  button: {
    padding: '10px 24px',
    backgroundColor: '#4a90e2',
    color: '#fff',
    border: 'none',
    borderRadius: '4px',
    fontSize: '15px',
    cursor: 'pointer',
  },
  preview: {
    width: '80px',
    height: '80px',
    borderRadius: '50%',
    objectFit: 'cover',
    marginTop: '10px',
    display: 'block',
  },
};

export default Step1Profile;

import React from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useFormik } from 'formik';
import * as Yup from 'yup';
import { savePaymentInfo, setStep } from '../redux/actions';
import { RootState } from '../redux/store';

const Step3Payment: React.FC = () => {
  const dispatch = useDispatch();
  const savedPayment = useSelector((state: RootState) => state.paymentInfo);

  const formik = useFormik({
    initialValues: {
      cardNumber: savedPayment.cardNumber,
      expiryDate: savedPayment.expiryDate,
      cvv: savedPayment.cvv,
    },
    validationSchema: Yup.object({
      cardNumber: Yup.string()
        .matches(/^\d{16}$/, 'Card number must be 16 digits')
        .required('Card number is required'),
      expiryDate: Yup.string()
        .matches(/^(0[1-9]|1[0-2])\/\d{2}$/, 'Format: MM/YY')
        .required('Expiry date is required'),
      cvv: Yup.string()
        .matches(/^\d{3,4}$/, 'CVV must be 3 or 4 digits')
        .required('CVV is required'),
    }),
    onSubmit: (values) => {
      dispatch(savePaymentInfo(values));
      dispatch(setStep(4));
    },
  });

  return (
    <div style={styles.wrapper}>
      <h2>Step 3: Payment Information</h2>
      <p style={styles.note}>
        Note: This is a demo. Do not enter real card details.
      </p>
      <form onSubmit={formik.handleSubmit}>
        <div style={styles.field}>
          <label style={styles.label}>Card Number</label>
          <input
            name="cardNumber"
            value={formik.values.cardNumber}
            onChange={formik.handleChange}
            onBlur={formik.handleBlur}
            style={styles.input}
            placeholder="1234567890123456"
            maxLength={16}
          />
          {formik.touched.cardNumber && formik.errors.cardNumber && (
            <span style={styles.error}>{formik.errors.cardNumber}</span>
          )}
        </div>

        <div style={styles.row}>
          <div style={{ ...styles.field, flex: 1 }}>
            <label style={styles.label}>Expiry Date</label>
            <input
              name="expiryDate"
              value={formik.values.expiryDate}
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}
              style={styles.input}
              placeholder="MM/YY"
              maxLength={5}
            />
            {formik.touched.expiryDate && formik.errors.expiryDate && (
              <span style={styles.error}>{formik.errors.expiryDate}</span>
            )}
          </div>

          <div style={{ ...styles.field, flex: 1 }}>
            <label style={styles.label}>CVV</label>
            <input
              name="cvv"
              value={formik.values.cvv}
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}
              style={styles.input}
              placeholder="123"
              maxLength={4}
              type="password"
            />
            {formik.touched.cvv && formik.errors.cvv && (
              <span style={styles.error}>{formik.errors.cvv}</span>
            )}
          </div>
        </div>

        <div style={styles.navButtons}>
          <button
            type="button"
            onClick={() => dispatch(setStep(2))}
            style={styles.backButton}
          >
            Back
          </button>
          <button type="submit" style={styles.button}>
            Next
          </button>
        </div>
      </form>
    </div>
  );
};

const styles: { [key: string]: React.CSSProperties } = {
  wrapper: { padding: '20px 0' },
  note: { color: '#e67e22', fontSize: '13px', marginBottom: '16px' },
  field: { marginBottom: '16px' },
  row: { display: 'flex', gap: '16px' },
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
  navButtons: { display: 'flex', gap: '12px', marginTop: '8px' },
  backButton: {
    padding: '10px 24px',
    backgroundColor: '#999',
    color: '#fff',
    border: 'none',
    borderRadius: '4px',
    fontSize: '15px',
    cursor: 'pointer',
  },
  button: {
    padding: '10px 24px',
    backgroundColor: '#4a90e2',
    color: '#fff',
    border: 'none',
    borderRadius: '4px',
    fontSize: '15px',
    cursor: 'pointer',
  },
};

export default Step3Payment;

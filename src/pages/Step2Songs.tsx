import React from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useFormik, FieldArray, FormikProvider } from 'formik';
import * as Yup from 'yup';
import { saveSongs, setStep } from '../redux/actions';
import { RootState } from '../redux/store';

const Step2Songs: React.FC = () => {
  const dispatch = useDispatch();
  const savedSongs = useSelector((state: RootState) => state.songs);

  const formik = useFormik({
    initialValues: {
      songs: savedSongs.length > 0 ? savedSongs : [{ title: '', artist: '' }],
    },
    validationSchema: Yup.object({
      songs: Yup.array().of(
        Yup.object({
          title: Yup.string().required('Song title is required'),
          artist: Yup.string().required('Artist is required'),
        })
      ),
    }),
    onSubmit: (values) => {
      dispatch(saveSongs(values.songs));
      dispatch(setStep(3));
    },
  });

  return (
    <div style={styles.wrapper}>
      <h2>Step 2: Favorite Songs</h2>
      <FormikProvider value={formik}>
        <form onSubmit={formik.handleSubmit}>
          <FieldArray name="songs">
            {({ push, remove }) => (
              <div>
                {formik.values.songs.map((song, index) => (
                  <div key={index} style={styles.songRow}>
                    <div style={styles.songFields}>
                      <div style={styles.field}>
                        <label style={styles.label}>Song Title</label>
                        <input
                          name={`songs[${index}].title`}
                          value={song.title}
                          onChange={formik.handleChange}
                          onBlur={formik.handleBlur}
                          style={styles.input}
                          placeholder="Song title"
                        />
                        {(formik.touched.songs as any)?.[index]?.title &&
                          (formik.errors.songs as any)?.[index]?.title && (
                            <span style={styles.error}>
                              {(formik.errors.songs as any)[index].title}
                            </span>
                          )}
                      </div>
                      <div style={styles.field}>
                        <label style={styles.label}>Artist</label>
                        <input
                          name={`songs[${index}].artist`}
                          value={song.artist}
                          onChange={formik.handleChange}
                          onBlur={formik.handleBlur}
                          style={styles.input}
                          placeholder="Artist name"
                        />
                        {(formik.touched.songs as any)?.[index]?.artist &&
                          (formik.errors.songs as any)?.[index]?.artist && (
                            <span style={styles.error}>
                              {(formik.errors.songs as any)[index].artist}
                            </span>
                          )}
                      </div>
                    </div>
                    {formik.values.songs.length > 1 && (
                      <button
                        type="button"
                        onClick={() => remove(index)}
                        style={styles.removeBtn}
                      >
                        Remove
                      </button>
                    )}
                  </div>
                ))}
                <button
                  type="button"
                  onClick={() => push({ title: '', artist: '' })}
                  style={styles.addBtn}
                >
                  + Add Song
                </button>
              </div>
            )}
          </FieldArray>

          <div style={styles.navButtons}>
            <button
              type="button"
              onClick={() => dispatch(setStep(1))}
              style={styles.backButton}
            >
              Back
            </button>
            <button type="submit" style={styles.button}>
              Next
            </button>
          </div>
        </form>
      </FormikProvider>
    </div>
  );
};

const styles: { [key: string]: React.CSSProperties } = {
  wrapper: { padding: '20px 0' },
  songRow: {
    display: 'flex',
    alignItems: 'flex-start',
    gap: '12px',
    marginBottom: '16px',
    padding: '16px',
    border: '1px solid #e0e0e0',
    borderRadius: '6px',
    backgroundColor: '#fafafa',
  },
  songFields: { flex: 1 },
  field: { marginBottom: '10px' },
  label: { display: 'block', marginBottom: '4px', fontWeight: 500, fontSize: '13px' },
  input: {
    width: '100%',
    padding: '7px 10px',
    border: '1px solid #ccc',
    borderRadius: '4px',
    fontSize: '14px',
    boxSizing: 'border-box',
  },
  error: { color: 'red', fontSize: '12px', marginTop: '2px', display: 'block' },
  removeBtn: {
    padding: '6px 12px',
    backgroundColor: '#e74c3c',
    color: '#fff',
    border: 'none',
    borderRadius: '4px',
    cursor: 'pointer',
    fontSize: '13px',
    marginTop: '26px',
    whiteSpace: 'nowrap',
  },
  addBtn: {
    padding: '8px 16px',
    backgroundColor: '#27ae60',
    color: '#fff',
    border: 'none',
    borderRadius: '4px',
    cursor: 'pointer',
    fontSize: '14px',
    marginBottom: '20px',
  },
  navButtons: { display: 'flex', gap: '12px' },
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

export default Step2Songs;

import React from 'react'
import { useSelector, useDispatch } from 'react-redux'
import { Formik, Form, Field } from 'formik'
import * as Yup from 'yup'
import { setSettings } from '../slices/gameSlice'
import { useNavigate } from 'react-router-dom'
import Button from '../components/Button'

const SettingsSchema = Yup.object().shape({
  gridSize: Yup.number().oneOf([3, 4]).required(),
  speed: Yup.string().oneOf(['slow', 'normal', 'fast']).required(),
  timeLimit: Yup.number().min(10).max(120).required(),
})

export default function SettingsPage() {
  const { gridSize, speed, timeLimit } = useSelector((state) => state.game)
  const dispatch = useDispatch()
  const navigate = useNavigate()

  return (
    <div className={styles.page}>
      <div className={styles.card}>
        <h2>Game Settings</h2>
        <Formik
          initialValues={{ gridSize, speed, timeLimit }}
          validationSchema={SettingsSchema}
          onSubmit={(values) => {
            dispatch(setSettings(values))
            navigate('/')
          }}
        >
          {() => (
            <Form className={styles.form}>
              <label>
                Grid Size:
                <Field as="select" name="gridSize" className={styles.select}>
                  <option value={3}>3 × 3</option>
                  <option value={4}>4 × 4</option>
                </Field>
              </label>
              <label>
                Speed:
                <Field as="select" name="speed" className={styles.select}>
                  <option value="slow">Slow</option>
                  <option value="normal">Normal</option>
                  <option value="fast">Fast</option>
                </Field>
              </label>
              <label>
                Time Limit (seconds):
                <Field type="number" name="timeLimit" className={styles.select} />
              </label>
              <Button type="submit">Save</Button>
            </Form>
          )}
        </Formik>
      </div>
    </div>
  )
}

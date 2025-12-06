import React from 'react'
import { useForm } from 'react-hook-form'
import { yupResolver } from '@hookform/resolvers/yup'
import SettingsSchema from '../utils/settingsSchema'
import styles from '/src/components/SettingsForm.module.css'

export default function SettingsForm({ initialValues, onSubmit }) {
  const { register, handleSubmit, formState: { errors } } = useForm({
    defaultValues: initialValues,
    resolver: yupResolver(SettingsSchema),
    mode: 'onSubmit',
  })

  return (
    <form onSubmit={handleSubmit(onSubmit)} className={styles.form}>
      
      {/* Grid Size */}
      <label className={styles.label}>
        Grid Size:
        <select {...register('gridSize')} className={styles.select}>
          <option value={3}>3 × 3</option>
          <option value={4}>4 × 4</option>
        </select>
        {errors.gridSize && <div className={styles.error}>{errors.gridSize.message}</div>}
      </label>

      {/* Speed */}
      <label className={styles.label}>
        Speed:
        <select {...register('speed')} className={styles.select}>
          <option value="slow">Slow</option>
          <option value="normal">Normal</option>
          <option value="fast">Fast</option>
        </select>
        {errors.speed && <div className={styles.error}>{errors.speed.message}</div>}
      </label>

      {/* Time Limit */}
      <label className={styles.label}>
        Time Limit (seconds):
        <input
          type="number"
          {...register('timeLimit', { valueAsNumber: true })}
          className={styles.input}
          min={10}
        />
        {errors.timeLimit && <div className={styles.error}>{errors.timeLimit.message}</div>}
      </label>

      <button type="submit" className={styles.startBtn}>Start Game</button>
    </form>
  )
}

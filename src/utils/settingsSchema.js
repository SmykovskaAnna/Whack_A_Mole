import * as Yup from 'yup'

const SettingsSchema = Yup.object().shape({
  gridSize: Yup.number().oneOf([3, 4]).required('Grid size is required'),
  speed: Yup.string().oneOf(['slow', 'normal', 'fast']).required('Speed is required'),
  timeLimit: Yup.number().min(10, 'Min 10s').max(120, 'Max 120s').required('Time limit is required'),
})

export default SettingsSchema
import { useState, useCallback } from 'react'

export function useForm(initialValues = {}, validationRules = {}) {
  const [values, setValues] = useState(initialValues)
  const [errors, setErrors] = useState({})
  const [touched, setTouched] = useState({})
  const [isSubmitting, setIsSubmitting] = useState(false)

  const validate = useCallback(
    (fieldValues = values) => {
      const newErrors = {}
      Object.keys(validationRules).forEach((field) => {
        const rule = validationRules[field]
        const value = fieldValues[field]

        if (rule.required && (!value || !String(value).trim())) {
          newErrors[field] = rule.requiredMessage || `${field} is required`
        } else if (rule.minLength && String(value).trim().length < rule.minLength) {
          newErrors[field] = `Minimum ${rule.minLength} characters`
        } else if (rule.maxWords) {
          const words = value?.trim().split(/\s+/).filter(Boolean).length || 0
          if (words > rule.maxWords) newErrors[field] = `Maximum ${rule.maxWords} words`
        } else if (rule.pattern && !rule.pattern.test(value)) {
          newErrors[field] = rule.patternMessage || 'Invalid format'
        } else if (rule.custom) {
          const customError = rule.custom(value, fieldValues)
          if (customError) newErrors[field] = customError
        }
      })
      return newErrors
    },
    [values, validationRules]
  )

  const handleChange = (e) => {
    const { name, value } = e.target
    setValues((prev) => ({ ...prev, [name]: value }))
    if (touched[name]) {
      const errs = validate({ ...values, [name]: value })
      setErrors((prev) => ({ ...prev, [name]: errs[name] }))
    }
  }

  const handleBlur = (e) => {
    const { name } = e.target
    setTouched((prev) => ({ ...prev, [name]: true }))
    const errs = validate()
    setErrors((prev) => ({ ...prev, [name]: errs[name] }))
  }

  const handleSubmit = (onSubmit) => async (e) => {
    e?.preventDefault()
    const allTouched = Object.keys(values).reduce((acc, k) => ({ ...acc, [k]: true }), {})
    setTouched(allTouched)
    const errs = validate()
    setErrors(errs)
    if (Object.keys(errs).length > 0) return
    setIsSubmitting(true)
    try {
      await onSubmit(values)
    } finally {
      setIsSubmitting(false)
    }
  }

  const reset = () => {
    setValues(initialValues)
    setErrors({})
    setTouched({})
    setIsSubmitting(false)
  }

  const setValue = (name, value) => {
    setValues((prev) => ({ ...prev, [name]: value }))
  }

  return {
  values,
  errors,
  touched,
  isSubmitting,
  handleChange,
  handleBlur,
  handleSubmit,
  setValues,   
  reset,
  }
}
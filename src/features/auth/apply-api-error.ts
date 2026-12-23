import type { FieldValues, Path, UseFormSetError } from 'react-hook-form'
import { ApiError } from '../../shared/api'

/** Mostra o erro do backend no campo certo ou, se não for de um campo, no fim do form. */
export function applyApiError<T extends FieldValues>(
  error: Error,
  setError: UseFormSetError<T>,
  fields: Path<T>[],
) {
  const fieldErrors = error instanceof ApiError ? error.fields : []
  const known = fieldErrors.flatMap(({ field, message }) => {
    const name = fields.find((candidate) => candidate === field)
    return name ? [{ name, message }] : []
  })
  for (const { name, message } of known) setError(name, { message })
  if (known.length === 0) setError('root', { message: error.message })
}

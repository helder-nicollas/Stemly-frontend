import { z } from 'zod'

const errorBody = z.object({
  detail: z.string(),
  errors: z.array(z.object({ field: z.string(), message: z.string() })).default([]),
})

type ErrorBody = z.infer<typeof errorBody>

const NO_ANSWER: ErrorBody = {
  detail: 'O servidor não respondeu. Confira se a API está rodando.',
  errors: [],
}

/** Um erro no formato que o backend sempre devolve: { detail, errors? }. */
export class ApiError extends Error {
  status: number
  fields: ErrorBody['errors']

  constructor(status: number, body: ErrorBody = NO_ANSWER) {
    super(body.detail)
    this.status = status
    this.fields = body.errors
  }
}

/** O schema confere a resposta. Se a API mudar o formato, o erro aparece aqui. */
export async function api<T>(
  path: string,
  schema: z.ZodType<T>,
  init?: RequestInit,
): Promise<T> {
  let response: Response
  try {
    response = await fetch(`/api${path}`, init)
  } catch {
    throw new ApiError(0)
  }
  const text = await response.text()
  if (!response.ok) throw new ApiError(response.status, parseError(text))
  return schema.parse(text ? JSON.parse(text) : undefined)
}

export function postJson<T>(path: string, schema: z.ZodType<T>, body?: unknown) {
  return api(path, schema, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(body),
  })
}

/** Usa XMLHttpRequest porque o fetch não informa o progresso de um envio. */
export function uploadFile<T>(
  path: string,
  schema: z.ZodType<T>,
  file: File,
  onProgress: (fraction: number) => void,
): Promise<T> {
  return new Promise((resolve, reject) => {
    const form = new FormData()
    form.append('file', file)

    const request = new XMLHttpRequest()
    request.open('POST', `/api${path}`)
    request.upload.onprogress = (event) => {
      if (event.lengthComputable) onProgress(event.loaded / event.total)
    }
    request.onerror = () => reject(new ApiError(0))
    request.onload = () => {
      if (request.status >= 300) {
        reject(new ApiError(request.status, parseError(request.responseText)))
        return
      }
      const result = schema.safeParse(JSON.parse(request.responseText))
      if (result.success) resolve(result.data)
      else reject(result.error)
    }
    request.send(form)
  })
}

function parseError(text: string): ErrorBody | undefined {
  try {
    return errorBody.parse(JSON.parse(text))
  } catch {
    return undefined
  }
}

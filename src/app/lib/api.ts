import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'

import type {
  AdminOverview,
  AuthStatus,
  Coach,
  ConfirmationEmail,
  ContactMessage,
  CourtType,
  LessonRequest,
  Location,
  Me,
  MessageInput,
  MessageStatus,
  Participant,
  Programme,
  ProgrammeInput,
  PublicContent,
  RequestEvent,
  RequestInput,
  RequestStatus,
  RequestType,
  CoachInput,
  LocationInput,
} from '../../shared/types'
import { fallbackContent } from './fallback-content'

export class ApiError extends Error {
  constructor(
    public status: number,
    message: string,
    public code?: string,
    public errors?: Record<string, string>,
  ) {
    super(message)
  }
}

export async function api<T>(path: string, init?: RequestInit & { json?: unknown }): Promise<T> {
  const { json, ...rest } = init ?? {}
  const response = await fetch(`/api${path}`, {
    credentials: 'same-origin',
    ...rest,
    headers: {
      accept: 'application/json',
      ...(json !== undefined ? { 'content-type': 'application/json' } : {}),
      ...(rest.headers ?? {}),
    },
    body: json !== undefined ? JSON.stringify(json) : rest.body,
  })
  if (!response.ok) {
    let message = 'Er ging iets mis.'
    let code: string | undefined
    let errors: Record<string, string> | undefined
    try {
      const body = (await response.json()) as { error?: string; message?: string; errors?: Record<string, string> }
      message = body.message ?? message
      code = body.error
      errors = body.errors
    } catch {
      /* geen JSON-body */
    }
    throw new ApiError(response.status, message, code, errors)
  }
  if (response.status === 204) return undefined as T
  return (await response.json()) as T
}

export const useAuthStatus = () =>
  useQuery({ queryKey: ['auth-status'], queryFn: () => api<AuthStatus>('/auth/status'), staleTime: 60_000 })

export const useMe = () =>
  useQuery({ queryKey: ['me'], queryFn: () => api<Me>('/me'), retry: false, staleTime: 30_000 })

/**
 * Aanbod uit de API. Op een statische host (Plesk) bestaat die API niet; dan
 * valt de site terug op het aanbod dat in de build zit, zodat pagina's en het
 * formulier nooit leeg blijven.
 */
async function loadPublicContent(): Promise<PublicContent> {
  try {
    return await api<PublicContent>('/public/content')
  } catch (error) {
    console.warn('Aanbod uit de build gebruikt; de API is niet bereikbaar.', error)
    return fallbackContent
  }
}

/**
 * Dezelfde inhoud als de terugval meteen als eerste waarde, zodat de prerender
 * (die geen API heeft) het aanbod en de trainer al in de HTML zet en de pagina
 * bij het starten niet eerst leeg is. De query haalt daarna gewoon verse
 * gegevens op.
 */
export const usePublicContent = () =>
  useQuery({
    queryKey: ['public-content'],
    queryFn: loadPublicContent,
    placeholderData: fallbackContent,
    staleTime: 30_000,
  })

export const useAdminOverview = () =>
  useQuery({ queryKey: ['admin-overview'], queryFn: () => api<AdminOverview>('/admin/overview') })

export interface RequestFilters {
  status?: RequestStatus | ''
  type?: RequestType | ''
  q?: string
}

export const useAdminRequests = (filters: RequestFilters) =>
  useQuery({
    queryKey: ['admin-requests', filters],
    queryFn: () => {
      const params = new URLSearchParams()
      if (filters.status) params.set('status', filters.status)
      if (filters.type) params.set('type', filters.type)
      if (filters.q?.trim()) params.set('q', filters.q.trim())
      return api<{ items: LessonRequest[]; total: number }>(`/admin/requests?${params}`)
    },
    placeholderData: (previous) => previous,
  })

export const useAdminRequest = (id: string | undefined) =>
  useQuery({
    queryKey: ['admin-request', id],
    queryFn: () => api<{ request: LessonRequest; events: RequestEvent[] }>(`/admin/requests/${id}`),
    enabled: Boolean(id),
  })

export const useAdminProgrammes = () =>
  useQuery({ queryKey: ['admin-programmes'], queryFn: () => api<{ items: Programme[] }>('/admin/programmes') })

export const useAdminCoaches = () =>
  useQuery({ queryKey: ['admin-coaches'], queryFn: () => api<{ items: Coach[] }>('/admin/coaches') })

export const useAdminLocations = () =>
  useQuery({ queryKey: ['admin-locations'], queryFn: () => api<{ items: Location[] }>('/admin/locations') })

export const useAdminMessages = (filters: { status?: MessageStatus | ''; q?: string }) =>
  useQuery({
    queryKey: ['admin-messages', filters],
    queryFn: () => {
      const params = new URLSearchParams()
      if (filters.status) params.set('status', filters.status)
      if (filters.q?.trim()) params.set('q', filters.q.trim())
      return api<{ items: ContactMessage[] }>(`/admin/messages?${params}`)
    },
    placeholderData: (previous) => previous,
  })

function useInvalidator() {
  const client = useQueryClient()
  return (...keys: string[]) => Promise.all(keys.map((key) => client.invalidateQueries({ queryKey: [key] })))
}

function useAdminMutation<TInput, TResult>(
  run: (input: TInput) => Promise<TResult>,
  invalidates: string[],
) {
  const invalidate = useInvalidator()
  return useMutation({
    mutationFn: run,
    onSuccess: () => {
      void invalidate(...invalidates)
    },
  })
}

export const updateRequest = (id: string, input: Record<string, unknown>) =>
  api<{ request: LessonRequest }>(`/admin/requests/${id}`, { method: 'PATCH', json: input })

export const useUpdateRequest = () =>
  useAdminMutation((input: { id: string; patch: Record<string, unknown> }) => updateRequest(input.id, input.patch), [
    'admin-requests',
    'admin-request',
    'admin-overview',
  ])

export const useDeleteRequest = () =>
  useAdminMutation((id: string) => api<{ ok: true }>(`/admin/requests/${id}`, { method: 'DELETE' }), [
    'admin-requests',
    'admin-overview',
  ])

export const useSaveProgramme = () =>
  useAdminMutation(
    (input: { id?: string; values: ProgrammeInput; sortOrder: number }) =>
      api<{ programme: Programme }>(input.id ? `/admin/programmes/${input.id}` : '/admin/programmes', {
        method: input.id ? 'PATCH' : 'POST',
        json: { ...input.values, sortOrder: input.sortOrder },
      }),
    ['admin-programmes', 'admin-overview', 'public-content'],
  )

export const useDeleteProgramme = () =>
  useAdminMutation((id: string) => api<{ ok: true }>(`/admin/programmes/${id}`, { method: 'DELETE' }), [
    'admin-programmes',
    'admin-overview',
    'public-content',
  ])

export const useSaveCoach = () =>
  useAdminMutation(
    (input: { id?: string; values: CoachInput; sortOrder: number }) =>
      api<{ coach: Coach }>(input.id ? `/admin/coaches/${input.id}` : '/admin/coaches', {
        method: input.id ? 'PATCH' : 'POST',
        json: { ...input.values, sortOrder: input.sortOrder },
      }),
    ['admin-coaches', 'public-content'],
  )

export const useDeleteCoach = () =>
  useAdminMutation((id: string) => api<{ ok: true }>(`/admin/coaches/${id}`, { method: 'DELETE' }), ['admin-coaches', 'public-content'])

export const useSaveLocation = () =>
  useAdminMutation(
    (input: { id?: string; values: LocationInput; sortOrder: number }) =>
      api<{ location: Location }>(input.id ? `/admin/locations/${input.id}` : '/admin/locations', {
        method: input.id ? 'PATCH' : 'POST',
        json: { ...input.values, sortOrder: input.sortOrder },
      }),
    ['admin-locations', 'public-content'],
  )

export const useDeleteLocation = () =>
  useAdminMutation((id: string) => api<{ ok: true }>(`/admin/locations/${id}`, { method: 'DELETE' }), ['admin-locations', 'public-content'])

export const useUpdateMessage = () =>
  useAdminMutation(
    (input: { id: string; status: MessageStatus; adminNote: string }) =>
      api<{ message: ContactMessage }>(`/admin/messages/${input.id}`, {
        method: 'PATCH',
        json: { status: input.status, adminNote: input.adminNote },
      }),
    ['admin-messages', 'admin-overview'],
  )

export const useDeleteMessage = () =>
  useAdminMutation((id: string) => api<{ ok: true }>(`/admin/messages/${id}`, { method: 'DELETE' }), [
    'admin-messages',
    'admin-overview',
  ])

export async function submitRequest(input: RequestInput) {
  return api<{
    request: {
      reference: string
      type: RequestType
      status: RequestStatus
      programmeTitle: string
      studentName: string
      participants: Participant[]
      locationName: string | null
      courtType: CourtType | null
      preferredDate: string | null
      preferredSlot: string | null
      contactEmail: string
      confirmationEmail: ConfirmationEmail
    }
  }>('/public/requests', { method: 'POST', json: input })
}

export async function submitMessage(input: MessageInput) {
  return api<{ message: { reference: string } }>('/public/messages', { method: 'POST', json: input })
}

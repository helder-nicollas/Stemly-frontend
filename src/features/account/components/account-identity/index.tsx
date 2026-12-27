import { Avatar } from '@/components/avatar'
import { formatDate } from '@/helpers/format'
import type { User } from '@/shared/schemas'
import './account-identity.css'

export function AccountIdentity({ user }: { user: User }) {
  return (
    <div className="account-identity">
      <Avatar name={user.name} size="large" />
      <div>
        <strong>{user.name}</strong>
        <p>{user.email}</p>
        {user.created_at && <small>Na Stemly desde {formatDate(user.created_at)}</small>}
      </div>
    </div>
  )
}

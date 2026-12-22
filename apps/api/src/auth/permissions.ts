import { CurrentUser, hasPermission, type Permission } from "@deals-crm-core/contract"
import { Effect } from "effect"
import { HttpApiError } from "effect/http-api"

export const requirePermission = (permission: Permission) =>
  Effect.gen(function* () {
    const user = yield* CurrentUser
    if (!hasPermission(user, permission)) return yield* new HttpApiError.Forbidden()
    return user
  })

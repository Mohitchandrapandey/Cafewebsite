import { createHash, createHmac, timingSafeEqual } from 'node:crypto'

export const SESSION_COOKIE = 'amara_admin_session'
export const SESSION_DURATION_SECONDS = 8 * 60 * 60

export function getAdminConfig() {
  const password = process.env.ADMIN_PASSWORD
  const sessionSecret = process.env.ADMIN_SESSION_SECRET

  if (!password || password.length < 16 || !sessionSecret || Buffer.byteLength(sessionSecret) < 32) {
    return null
  }

  return { password, sessionSecret }
}

export function secretsMatch(candidate, expected) {
  const candidateHash = createHash('sha256').update(candidate).digest()
  const expectedHash = createHash('sha256').update(expected).digest()
  return timingSafeEqual(candidateHash, expectedHash)
}

export function createSessionToken(sessionSecret, now = Date.now()) {
  const payload = Buffer.from(JSON.stringify({ exp: now + SESSION_DURATION_SECONDS * 1000 })).toString('base64url')
  const signature = createHmac('sha256', sessionSecret).update(payload).digest('base64url')
  return `${payload}.${signature}`
}

export function isValidSessionToken(token, sessionSecret, now = Date.now()) {
  if (typeof token !== 'string') return false
  const [payload, signature, extra] = token.split('.')
  if (!payload || !signature || extra) return false

  const expectedSignature = createHmac('sha256', sessionSecret).update(payload).digest()
  let actualSignature
  try {
    actualSignature = Buffer.from(signature, 'base64url')
  } catch {
    return false
  }
  if (actualSignature.length !== expectedSignature.length || !timingSafeEqual(actualSignature, expectedSignature)) {
    return false
  }

  try {
    const session = JSON.parse(Buffer.from(payload, 'base64url').toString('utf8'))
    return Number.isFinite(session.exp) && session.exp > now
  } catch {
    return false
  }
}

export function getSessionCookie(req) {
  const cookies = req.headers.cookie || ''
  const entry = cookies.split(';').map((part) => part.trim()).find((part) => part.startsWith(`${SESSION_COOKIE}=`))
  return entry ? entry.slice(SESSION_COOKIE.length + 1) : ''
}

export function setSessionCookie(res, token) {
  const secure = process.env.NODE_ENV === 'production' ? '; Secure' : ''
  res.setHeader(
    'Set-Cookie',
    `${SESSION_COOKIE}=${token}; HttpOnly; Path=/; SameSite=Strict; Max-Age=${SESSION_DURATION_SECONDS}${secure}`,
  )
}

export function clearSessionCookie(res) {
  const secure = process.env.NODE_ENV === 'production' ? '; Secure' : ''
  res.setHeader('Set-Cookie', `${SESSION_COOKIE}=; HttpOnly; Path=/; SameSite=Strict; Max-Age=0${secure}`)
}

export function setNoStore(res) {
  res.setHeader('Cache-Control', 'no-store')
}

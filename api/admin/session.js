import { getAdminConfig, getSessionCookie, isValidSessionToken, setNoStore } from '../../server/adminAuth.js'

export default function handler(req, res) {
  setNoStore(res)
  if (req.method !== 'GET') {
    res.setHeader('Allow', 'GET')
    return res.status(405).json({ error: 'Method not allowed' })
  }

  const config = getAdminConfig()
  if (!config) {
    return res.status(503).json({ error: 'Admin authentication is not configured.' })
  }

  if (!isValidSessionToken(getSessionCookie(req), config.sessionSecret)) {
    return res.status(401).json({ authenticated: false })
  }

  return res.status(200).json({ authenticated: true })
}

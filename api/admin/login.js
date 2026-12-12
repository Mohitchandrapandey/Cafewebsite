import { getAdminConfig, createSessionToken, secretsMatch, setNoStore, setSessionCookie } from '../../server/adminAuth.js'

export default function handler(req, res) {
  setNoStore(res)
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST')
    return res.status(405).json({ error: 'Method not allowed' })
  }

  const config = getAdminConfig()
  if (!config) {
    return res.status(503).json({ error: 'Admin authentication is not configured. Contact the site administrator.' })
  }

  const password = typeof req.body?.password === 'string' ? req.body.password : ''
  if (password.length > 1024 || !secretsMatch(password, config.password)) {
    return res.status(401).json({ error: 'Incorrect password.' })
  }

  setSessionCookie(res, createSessionToken(config.sessionSecret))
  return res.status(200).json({ authenticated: true })
}

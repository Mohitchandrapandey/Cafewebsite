import assert from 'node:assert/strict'
import test from 'node:test'
import login from '../api/admin/login.js'
import session from '../api/admin/session.js'
import {
  createSessionToken,
  isValidSessionToken,
  secretsMatch,
  SESSION_DURATION_SECONDS,
} from './adminAuth.js'

function createResponse() {
  return {
    headers: {},
    statusCode: 200,
    body: undefined,
    setHeader(name, value) {
      this.headers[name] = value
    },
    status(code) {
      this.statusCode = code
      return this
    },
    json(body) {
      this.body = body
      return this
    },
  }
}

test('session tokens reject tampering and expire after eight hours', () => {
  const secret = 'a'.repeat(32)
  const now = 1_000_000
  const token = createSessionToken(secret, now)
  assert.equal(isValidSessionToken(token, secret, now), true)
  assert.equal(isValidSessionToken(`${token}x`, secret, now), false)
  assert.equal(isValidSessionToken(token, secret, now + SESSION_DURATION_SECONDS * 1000), false)
})

test('password matching compares secrets without direct string comparison', () => {
  assert.equal(secretsMatch('correct-password', 'correct-password'), true)
  assert.equal(secretsMatch('wrong-password', 'correct-password'), false)
})

test('login issues an HTTP-only session cookie accepted by the session endpoint', () => {
  const previousPassword = process.env.ADMIN_PASSWORD
  const previousSecret = process.env.ADMIN_SESSION_SECRET
  process.env.ADMIN_PASSWORD = 'a-strong-admin-password'
  process.env.ADMIN_SESSION_SECRET = 'b'.repeat(32)

  try {
    const loginResponse = createResponse()
    login({ method: 'POST', body: { password: process.env.ADMIN_PASSWORD } }, loginResponse)

    assert.equal(loginResponse.statusCode, 200)
    assert.match(loginResponse.headers['Set-Cookie'], /HttpOnly/)
    assert.match(loginResponse.headers['Set-Cookie'], /SameSite=Strict/)

    const cookie = loginResponse.headers['Set-Cookie'].split(';')[0]
    const sessionResponse = createResponse()
    session({ method: 'GET', headers: { cookie } }, sessionResponse)
    assert.equal(sessionResponse.statusCode, 200)
    assert.deepEqual(sessionResponse.body, { authenticated: true })
  } finally {
    if (previousPassword === undefined) delete process.env.ADMIN_PASSWORD
    else process.env.ADMIN_PASSWORD = previousPassword
    if (previousSecret === undefined) delete process.env.ADMIN_SESSION_SECRET
    else process.env.ADMIN_SESSION_SECRET = previousSecret
  }
})

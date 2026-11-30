// Dev server only: a small fake of the GitHub contents API, so the add / edit
// / delete screens can be tested without a real token. Use a token that
// starts with "mock" in the app's settings while running `npm run dev`.
// "mock-readonly" answers every write with 403.
//
// Files live in memory (seeded from the real collection files), so testing
// never changes the files on disk.
import { createHash } from 'node:crypto'
import { readdirSync, readFileSync } from 'node:fs'
import { resolve } from 'node:path'

const PREFIX = '/__mock-github'

function readBody(req) {
  return new Promise((ok, fail) => {
    let data = ''
    req.on('data', chunk => (data += chunk))
    req.on('end', () => ok(data))
    req.on('error', fail)
  })
}

export default function mockGithub({ dir }) {
  return {
    name: 'mock-github',
    apply: 'serve',
    configureServer(server) {
      const files = new Map()
      const root = resolve(server.config.root, dir)
      for (const name of readdirSync(root)) {
        if (name.endsWith('.json')) files.set(`${dir}/${name}`, readFileSync(resolve(root, name), 'utf8'))
      }
      const sha = text => createHash('sha1').update(text).digest('hex')
      const log = msg => server.config.logger.info(`[mock-github] ${msg}`)

      server.middlewares.use(PREFIX, async (req, res) => {
        const send = (status, body) => {
          res.statusCode = status
          res.setHeader('Content-Type', 'application/json')
          res.end(JSON.stringify(body ?? {}))
        }

        const auth = req.headers.authorization || ''
        if (!auth.startsWith('Bearer mock')) return send(401, { message: 'Bad credentials' })
        const readonly = auth === 'Bearer mock-readonly'

        const { pathname } = new URL(req.url, 'http://local')
        if (req.method === 'GET' && pathname === '/user') return send(200, { login: 'mock-user' })

        const match = pathname.match(/^\/repos\/[^/]+\/[^/]+(?:\/contents\/(.+))?$/)
        if (!match) return send(404, { message: 'Not Found' })
        const path = match[1] ? decodeURIComponent(match[1]) : null
        if (path == null) return send(200, { full_name: 'mock/repo' })

        if (req.method === 'GET') {
          if (path === dir) {
            return send(200, [...files.keys()].sort().map(p => ({
              type: 'file', name: p.split('/').pop(), path: p, sha: sha(files.get(p)),
            })))
          }
          if (!files.has(path)) return send(404, { message: 'Not Found' })
          const text = files.get(path)
          return send(200, {
            type: 'file',
            path,
            sha: sha(text),
            encoding: 'base64',
            content: Buffer.from(text).toString('base64').replace(/(.{60})/g, '$1\n'),
          })
        }

        if (readonly) return send(403, { message: 'Resource not accessible by personal access token' })
        const body = JSON.parse((await readBody(req)) || '{}')

        if (req.method === 'PUT') {
          const exists = files.has(path)
          if (exists && !body.sha) return send(422, { message: '"sha" wasn\'t supplied.' })
          if (exists && body.sha !== sha(files.get(path))) return send(409, { message: 'Conflict' })
          const text = Buffer.from(body.content, 'base64').toString('utf8')
          files.set(path, text)
          log(`commit: ${body.message}`)
          return send(exists ? 200 : 201, { content: { path, sha: sha(text) } })
        }

        if (req.method === 'DELETE') {
          if (!files.has(path)) return send(404, { message: 'Not Found' })
          if (body.sha !== sha(files.get(path))) return send(409, { message: 'Conflict' })
          files.delete(path)
          log(`commit: ${body.message}`)
          return send(200, {})
        }

        return send(405, { message: 'Method not allowed' })
      })
    },
  }
}

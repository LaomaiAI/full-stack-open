// Small backend for query-anecdotes: validates anecdote length (>= 5 chars),
// like the course template server. In-memory data, port 3001.
import { createServer } from 'node:http'

let anecdotes = [
  {
    "content": "If it hurts, do it more often",
    "id": "47145",
    "votes": 0
  },
  {
    "content": "Adding manpower to a late software project makes it later!",
    "id": "21149",
    "votes": 0
  },
  {
    "content": "The first 90 percent of the code accounts for the first 90 percent of the development time...The remaining 10 percent of the code accounts for the other 90 percent of the development time.",
    "id": "69581",
    "votes": 0
  },
  {
    "content": "Any fool can write code that a computer can understand. Good programmers write code that humans can understand.",
    "id": "31847",
    "votes": 0
  },
  {
    "content": "Premature optimization is the root of all evil.",
    "id": "16664",
    "votes": 0
  },
  {
    "content": "Debugging is twice as hard as writing the code in the first place. Therefore, if you write the code as cleverly as possible, you are, by definition, not smart enough to debug it.",
    "id": "98312",
    "votes": 0
  }
]
let nextId = 100000
const send = (res, status, body) => {
  res.writeHead(status, {
    'Content-Type': 'application/json',
    'Access-Control-Allow-Origin': '*',
    'Access-Control-Allow-Methods': 'GET,POST,PUT,OPTIONS',
    'Access-Control-Allow-Headers': 'Content-Type',
  })
  res.end(JSON.stringify(body))
}
const readBody = (req) => new Promise((resolve) => {
  let data = ''
  req.on('data', (chunk) => { data += chunk })
  req.on('end', () => resolve(data ? JSON.parse(data) : {}))
})

createServer(async (req, res) => {
  if (req.method === 'OPTIONS') return send(res, 204, {})
  const url = new URL(req.url, 'http://localhost:3001')
  if (url.pathname === '/anecdotes' && req.method === 'GET') return send(res, 200, anecdotes)
  if (url.pathname === '/anecdotes' && req.method === 'POST') {
    const { content } = await readBody(req)
    if (!content || content.length < 5) {
      return send(res, 400, { error: 'anecdote must have length at least 5' })
    }
    const anecdote = { content, id: String(nextId++), votes: 0 }
    anecdotes = anecdotes.concat(anecdote)
    return send(res, 201, anecdote)
  }
  const match = url.pathname.match(/^\/anecdotes\/(.+)$/)
  if (match && req.method === 'PUT') {
    const body = await readBody(req)
    const index = anecdotes.findIndex(a => a.id === match[1])
    if (index === -1) return send(res, 404, { error: 'anecdote not found' })
    anecdotes[index] = { ...anecdotes[index], ...body, id: match[1] }
    return send(res, 200, anecdotes[index])
  }
  return send(res, 404, { error: 'unknown endpoint' })
}).listen(3001, () => console.log('query-anecdotes server running on port 3001'))

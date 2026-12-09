#!/usr/bin/env node
/**
 * SocialGummy MCP Stdio-to-Streamable-HTTP Bridge
 * Zero-dependency Node 18+ bridge connecting local stdio MCP clients
 * (Claude Desktop, Cursor, Windsurf, VS Code, Gemini CLI, Antigravity)
 * to the remote SocialGummy Streamable HTTP MCP server.
 */

import readline from "node:readline"

const ENDPOINT = process.env.SOCIALGUMMY_MCP_URL || "https://www.socialgummy.com/api/mcp"
const API_KEY = process.env.SOCIALGUMMY_API_KEY || ""

const rl = readline.createInterface({
  input: process.stdin,
  crlfDelay: Infinity,
})

function sendStdout(obj) {
  process.stdout.write(`${JSON.stringify(obj)}\n`)
}

async function forwardMessage(line) {
  const trimmed = line.trim()
  if (!trimmed) return

  let parsed
  try {
    parsed = JSON.parse(trimmed)
  } catch {
    sendStdout({
      jsonrpc: "2.0",
      id: null,
      error: { code: -32700, message: "Parse error" },
    })
    return
  }

  try {
    const headers = {
      "Content-Type": "application/json",
      Accept: "application/json",
      "MCP-Protocol-Version": "2025-03-26",
    }
    if (API_KEY) {
      headers.Authorization = `Bearer ${API_KEY}`
    }

    const res = await fetch(ENDPOINT, {
      method: "POST",
      headers,
      body: JSON.stringify(parsed),
    })

    if (res.status === 202 || res.status === 204) {
      return
    }

    const text = await res.text()
    if (!text.trim()) return

    try {
      const json = JSON.parse(text)
      sendStdout(json)
    } catch {
      if (parsed?.id !== undefined) {
        sendStdout({
          jsonrpc: "2.0",
          id: parsed.id,
          error: { code: -32603, message: `Unexpected server response (${res.status})` },
        })
      }
    }
  } catch (err) {
    if (parsed?.id !== undefined) {
      sendStdout({
        jsonrpc: "2.0",
        id: parsed.id,
        error: {
          code: -32603,
          message: err instanceof Error ? err.message : "Network error connecting to SocialGummy MCP",
        },
      })
    }
  }
}

rl.on("line", (line) => {
  void forwardMessage(line)
})

rl.on("close", () => {
  process.exit(0)
})

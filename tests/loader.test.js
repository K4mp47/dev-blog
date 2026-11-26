import { test } from 'node:test'
import assert from 'node:assert/strict'
import React from 'react'
import { renderToStaticMarkup } from 'react-dom/server'
import { createServer } from 'vite'

test('loader renders custom shape, size and gradient with unique IDs', async () => {
  const server = await createServer({ server: { middlewareMode: true }, appType: 'custom' })
  try {
    const { Loader } = await server.ssrLoadModule('/components/Loader.tsx')
    const loader = React.createElement(Loader, {
      size: 48, gradient: ['red', 'blue'], viewBox: '0 0 10 10',
    }, React.createElement('path', { d: 'M0 0 L10 10' }))
    const html = renderToStaticMarkup(React.createElement('div', null, loader, loader))
    assert.match(html, /width:48px/)
    assert.match(html, /viewBox="0 0 10 10"/)
    assert.match(html, /d="M0 0 L10 10"/)
    assert.match(html, /stop-color="red"/)
    assert.match(html, /stop-color="blue"/)
    assert.match(html, /aria-label="Loading"/)
    const ids = [...html.matchAll(/<linearGradient id="([^"]+)"/g)].map((match) => match[1])
    assert.equal(new Set(ids).size, 2)
  } finally {
    await server.close()
  }
})

test('loader uses the supplied solid color when no gradient is given', async () => {
  const server = await createServer({ server: { middlewareMode: true }, appType: 'custom' })
  try {
    const { Loader } = await server.ssrLoadModule('/components/Loader.tsx')
    const html = renderToStaticMarkup(React.createElement(Loader, { color: 'purple' }))
    assert.match(html, /color:purple/)
    assert.match(html, /stroke="currentColor"/)
    assert.doesNotMatch(html, /<linearGradient/)
  } finally {
    await server.close()
  }
})

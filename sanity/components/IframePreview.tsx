import React, { useState, useEffect } from 'react'
import { useClient, useCurrentUser } from 'sanity'
import { createPreviewSecret } from '@sanity/preview-url-secret/create-secret'

export interface IframePreviewProps {
  document: {
    displayed: {
      slug?: { current?: string }
      _type: string
      title?: string
    }
  }
}

export default function IframePreview({ document }: IframePreviewProps) {
  const { displayed } = document
  const slug = displayed.slug?.current
  const type = displayed._type

  const client = useClient({ apiVersion: '2024-01-01' })
  const userId = useCurrentUser()?.id

  const [previewUrl, setPreviewUrl] = useState<string>('')
  const [error, setError] = useState<string>('')
  const [reloadCount, setReloadCount] = useState(0)

  useEffect(() => {
    if (!slug) return

    // Dynamic base URL resolution
    let baseUrl = 'https://rabinmishra.com.np'
    if (typeof window !== 'undefined') {
      const { hostname, port, origin } = window.location
      if (hostname === 'localhost' || hostname === '127.0.0.1') {
        // If running standalone studio (default port 3333), fallback to dev port 3000
        // Otherwise (embedded studio), use the current page origin (handles port 3000, 3001, 3002, etc.)
        baseUrl = port === '3333' ? 'http://localhost:3000' : origin
      }
    }

    // A secret that expires after an hour, stored in Sanity as the signed-in editor and
    // checked by /api/draft/preview on the server. Nothing secret is in this bundle.
    let cancelled = false
    setError('')
    createPreviewSecret(client as any, 'studio-preview-tab', window.location.href, userId)
      .then(({ secret }) => {
        if (cancelled) return
        const params = new URLSearchParams({ 'sanity-preview-secret': secret, slug, type })
        setPreviewUrl(`${baseUrl}/api/draft/preview?${params}`)
      })
      .catch((err) => {
        console.error('Could not create a preview secret', err)
        if (!cancelled) setError('Could not start the preview. Your account needs edit access to this project.')
      })

    return () => {
      cancelled = true
    }
  }, [client, userId, slug, type, reloadCount])

  if (!slug) {
    return (
      <div style={{ padding: '2rem', textAlign: 'center', fontFamily: 'sans-serif', color: '#666' }}>
        <h3>Please enter a title and generate a slug first to see the preview.</h3>
      </div>
    )
  }

  if (error) {
    return (
      <div style={{ padding: '2rem', textAlign: 'center', fontFamily: 'sans-serif', color: '#666' }}>
        <h3>{error}</h3>
      </div>
    )
  }

  if (!previewUrl) {
    return (
      <div style={{ padding: '2rem', textAlign: 'center', fontFamily: 'sans-serif', color: '#666' }}>
        <h3>Generating preview URL...</h3>
      </div>
    )
  }

  return (
    <div style={{ width: '100%', height: '100%', display: 'flex', flexDirection: 'column' }}>
      <div
        style={{
          padding: '0.5rem 1rem',
          background: '#f4f4f5',
          borderBottom: '1px solid #e4e4e7',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          fontSize: '0.8rem',
          fontFamily: 'sans-serif',
          color: '#71717a'
        }}
      >
        <span>
          Preview:{' '}
          <code style={{ background: '#e4e4e7', padding: '0.2rem 0.4rem', borderRadius: '4px', wordBreak: 'break-all' }}>
            {type === 'post' ? `/blog/${slug}` : `/projects/${slug}`}
          </code>
        </span>
        <button
          onClick={() => setReloadCount((count) => count + 1)}
          style={{
            padding: '0.3rem 0.75rem',
            background: '#ffffff',
            border: '1px solid #d4d4d8',
            borderRadius: '4px',
            cursor: 'pointer',
            fontWeight: 600,
            color: '#18181b',
            whiteSpace: 'nowrap',
            marginLeft: '10px'
          }}
        >
          Refresh
        </button>
      </div>
      <iframe
        key={previewUrl}
        src={previewUrl}
        style={{ width: '100%', height: '100%', border: 'none', background: '#ffffff' }}
        title="Live Preview"
      />
    </div>
  )
}

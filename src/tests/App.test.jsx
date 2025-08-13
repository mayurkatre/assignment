import { render, screen } from '@testing-library/react'
import { describe, it, expect } from 'vitest'
import App from '../App'

describe('App', () => {
  it('renders Featured Listings heading', () => {
    render(<App />)
    expect(screen.getByText(/Featured Listings/i)).toBeTruthy()
  })
})

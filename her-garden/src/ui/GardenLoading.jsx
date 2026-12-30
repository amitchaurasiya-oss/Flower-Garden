import { Component } from 'react'
import './GardenLoading.css'

export function GardenLoading({ failed = false }) {
  return (
    <div className="garden-loading">
      <div className="garden-loading-content" role={failed ? 'alert' : 'status'}>
        <p>{failed ? 'The garden couldn’t open.' : 'Opening the garden…'}</p>
        {failed ? (
          <button type="button" onClick={() => window.location.reload()}>Try again</button>
        ) : (
          <div className="garden-loading-track" aria-hidden="true"><span /></div>
        )}
      </div>
    </div>
  )
}

export class GardenLoadBoundary extends Component {
  state = { failed: false }

  static getDerivedStateFromError() {
    return { failed: true }
  }

  render() {
    return this.state.failed ? <GardenLoading failed /> : this.props.children
  }
}

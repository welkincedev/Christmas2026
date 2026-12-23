import { Component } from 'react';
import './ErrorBoundary.css';

/**
 * Application-level Error Boundary.
 * Prevents raw stack traces from reaching visitors and provides a warm reload recovery option.
 */
export default class ErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  componentDidCatch() {
    // Intentionally suppress raw technical details in production UI.
  }

  handleReload = () => {
    window.location.href = '/';
  };

  render() {
    if (this.state.hasError) {
      return (
        <main className="error-boundary" role="alert">
          <div className="error-boundary__card">
            <span className="error-boundary__star" aria-hidden="true">
              &#10022;
            </span>
            <h1 className="error-boundary__title gold-shimmer">
              Something Interrupted the Magic
            </h1>
            <p className="error-boundary__text">
              We hit an unexpected pause while loading the Christmas experience.
              Please refresh to step back into the winter night.
            </p>
            <button
              type="button"
              className="error-boundary__btn"
              onClick={this.handleReload}
            >
              Return Home
            </button>
          </div>
        </main>
      );
    }

    return this.props.children;
  }
}

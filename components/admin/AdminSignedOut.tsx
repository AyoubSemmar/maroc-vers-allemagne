// Shown in place of an admin page when the session has expired mid-visit.
// A plain <a> on purpose: it forces a full load, so the layout runs again and
// shows the login form.
export default function AdminSignedOut() {
  return (
    <div className="adm-card">
      <p>Your admin session has ended.</p>
      {/* eslint-disable-next-line @next/next/no-html-link-for-pages */}
      <a href="/admin-access" className="adm-btn">Sign in again</a>
    </div>
  )
}

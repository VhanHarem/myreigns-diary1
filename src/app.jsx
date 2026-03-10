
import { useState, useEffect } from 'react';
import { supabase } from './supabaseClient';
import AuthPage from './loginAuth.jsx';
import ReignDiary from './rd.jsx';

function PasswordReset() {
  const [password, setPassword] = useState('')
  const [confirmPassword, setConfirmPassword] = useState('')
  const [error, setError] = useState(null)
  const [loading, setLoading] = useState(false)
  const [success, setSuccess] = useState(false)

  const handleSubmit = async (e) => {
    e.preventDefault()
    
    if (!password || !confirmPassword) {
      setError('Please fill in all fields.')
      return
    }
    
    if (password.length < 6) {
      setError('Password must be at least 6 characters.')
      return
    }
    
    if (password !== confirmPassword) {
      setError('Passwords do not match.')
      return
    }
    
    setLoading(true)
    setError(null)
    
    try {
      const { error } = await supabase.auth.updateUser({ password })
      if (error) setError(error.message)
      else setSuccess(true)
    } catch {
      setError('Something went wrong. Please try again.')
    }
    
    setLoading(false)
  }

  if (success) {
    return (
      <div style={{ minHeight:"100vh", background:"linear-gradient(160deg,#FDFCFA,#FAF8F5,#F8FAF8)", display:"flex", alignItems:"center", justifyContent:"center", fontFamily:"system-ui,sans-serif", padding:"20px" }}>
        <div style={{ width:"100%", maxWidth:400 }}>
          <div style={{ background:"white", borderRadius:24, padding:"28px", boxShadow:"0 2px 32px rgba(0,0,0,0.07)", textAlign:"center" }}>
            <h2 style={{ fontFamily:"'Playfair Display',Georgia,serif", fontSize:20, fontWeight:600, color:"#1C1A18", marginBottom:16 }}>
              Password Updated!
            </h2>
            <p style={{ color:"#74B87A", fontSize:14, marginBottom:20 }}>
              ✓ Your password has been successfully reset.
            </p>
            <p style={{ color:"#B8B4B0", fontSize:13, marginBottom:20 }}>
              You can now sign in with your new password.
            </p>
            <button 
              onClick={() => window.location.href = '/'}
              style={{ padding:"12px 24px", borderRadius:14, background:"#1C1A18", border:"none", color:"white", fontSize:14, fontWeight:500, cursor:"pointer" }}
            >
              Back to Login
            </button>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div style={{ minHeight:"100vh", background:"linear-gradient(160deg,#FDFCFA,#FAF8F5,#F8FAF8)", display:"flex", alignItems:"center", justifyContent:"center", fontFamily:"system-ui,sans-serif", padding:"20px" }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:wght@400;600&display=swap');
        input::placeholder { color: #C8C4C0; }
      `}</style>
      
      <div style={{ width:"100%", maxWidth:400 }}>
        <div style={{ textAlign:"center", marginBottom:36 }}>
          <h1 style={{ fontFamily:"'Playfair Display',Georgia,serif", fontSize:28, fontWeight:600, color:"#1C1A18", letterSpacing:"-0.03em" }}>Reign</h1>
          <p style={{ fontSize:14, color:"#B8B4B0", marginTop:6 }}>
            Set your new password
          </p>
        </div>

        <form style={{ background:"white", borderRadius:24, padding:"28px", boxShadow:"0 2px 32px rgba(0,0,0,0.07)" }} onSubmit={handleSubmit}>
          <h2 style={{ fontSize:18, fontWeight:600, color:"#1C1A18", marginBottom:20, textAlign:"center" }}>
            Reset Password
          </h2>
          
          <input
            type="password"
            placeholder="New password"
            value={password}
            onChange={e=>setPassword(e.target.value)}
            disabled={loading}
            style={{ display:"block", width:"100%", padding:"13px 16px", borderRadius:14, border:"1.5px solid #E8E4E0", background:"#FAFAF8", fontSize:15, color:"#1C1A18", outline:"none", marginBottom:12, opacity: loading ? 0.6 : 1 }}
          />
          <input
            type="password"
            placeholder="Confirm new password"
            value={confirmPassword}
            onChange={e=>setConfirmPassword(e.target.value)}
            disabled={loading}
            style={{ display:"block", width:"100%", padding:"13px 16px", borderRadius:14, border:"1.5px solid #E8E4E0", background:"#FAFAF8", fontSize:15, color:"#1C1A18", outline:"none", marginBottom:16, opacity: loading ? 0.6 : 1 }}
          />
          
          {error && (
            <div style={{ fontSize:13, color:"#E07070", marginBottom:12, textAlign:"center", padding:"10px 12px", background:"#FEF4F4", borderRadius:10, border:"1px solid #F4C4C4" }}>
              {error}
            </div>
          )}
          
          <button 
            type="submit"
            disabled={loading}
            style={{ width:"100%", padding:"14px", borderRadius:14, background:"#1C1A18", border:"none", color:"white", fontSize:15, fontWeight:600, cursor: loading ? "default" : "pointer", opacity: loading ? 0.7 : 1, transition:"opacity 0.2s" }}
          >
            {loading ? "Updating..." : "Update Password"}
          </button>
          
          <button 
            type="button"
            onClick={() => window.location.href = '/'}
            style={{ width:"100%", padding:"12px", borderRadius:14, background:"transparent", border:"1px solid #E8E4E0", color:"#9A948E", fontSize:14, fontWeight:500, cursor:"pointer", marginTop:12 }}
          >
            Back to Login
          </button>
        </form>
      </div>
    </div>
  )
}

export default function App() {
  const [session, setSession] = useState(null)
  const [loading, setLoading] = useState(true)
  const [resetMode, setResetMode] = useState(false)

  useEffect(() => {
    // Check for development reset mode
    const urlParams = new URLSearchParams(window.location.search);
    if (urlParams.get('reset') === 'true') {
      setResetMode(true);
      setLoading(false);
      // Clean up URL
      window.history.replaceState({}, document.title, window.location.pathname);
      return;
    }

    supabase.auth.getSession().then(({ data: { session } }) => {
      setSession(session)
      setLoading(false)
    })

    const { data: { subscription } } = supabase.auth.onAuthStateChange(
      (event, session) => {
        if (event === 'PASSWORD_RECOVERY') {
          setResetMode(true)
        } else {
          setResetMode(false)
        }
        setSession(session)
      }
    )

    return () => subscription.unsubscribe()
  }, [])

  if (loading) return <div style={{ minHeight:"100vh", background:"#FDFCFA" }}/>
  if (resetMode) return <PasswordReset />
  if (!session) return <AuthPage />
  return <ReignDiary userId={session.user.id} user={session.user} onSignOut={() => supabase.auth.signOut()} />
}
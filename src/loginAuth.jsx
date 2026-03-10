import { useState } from "react";
import { supabase } from "./supabaseClient";

const FloralBackground = () => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    style={{ position: "fixed", inset: 0, width: "100%", height: "100%", pointerEvents: "none", zIndex: 0 }}
    viewBox="0 0 1440 900"
    preserveAspectRatio="xMidYMid slice"
  >
    <defs>
      <radialGradient id="bg" cx="50%" cy="50%" r="80%">
        <stop offset="0%" stopColor="#FDFCFA" />
        <stop offset="100%" stopColor="#F8F4EF" />
      </radialGradient>
      <radialGradient id="glow1" cx="50%" cy="50%" r="50%">
        <stop offset="0%" stopColor="#F9C8D0" stopOpacity="0.28" />
        <stop offset="100%" stopColor="#F9C8D0" stopOpacity="0" />
      </radialGradient>
      <radialGradient id="glow2" cx="50%" cy="50%" r="50%">
        <stop offset="0%" stopColor="#B5D5C5" stopOpacity="0.22" />
        <stop offset="100%" stopColor="#B5D5C5" stopOpacity="0" />
      </radialGradient>
      <radialGradient id="glow3" cx="50%" cy="50%" r="50%">
        <stop offset="0%" stopColor="#C8B5D5" stopOpacity="0.18" />
        <stop offset="100%" stopColor="#C8B5D5" stopOpacity="0" />
      </radialGradient>
    </defs>

    <rect width="1440" height="900" fill="url(#bg)" />
    <ellipse cx="160" cy="180" rx="300" ry="260" fill="url(#glow1)" />
    <ellipse cx="1280" cy="720" rx="300" ry="260" fill="url(#glow2)" />
    <ellipse cx="850" cy="130" rx="240" ry="200" fill="url(#glow3)" />

    {/* TOP LEFT — Rose */}
    <g transform="translate(100,90)" opacity="0.9">
      {[0,45,90,135,180,225,270,315].map((a,i) => (
        <ellipse key={i} cx="0" cy="-36" rx="13" ry="22" fill={i%2===0?"#F4A7B9":"#F7BCC8"} transform={`rotate(${a})`} />
      ))}
      {[22,67,112,157,202,247,292,337].map((a,i) => (
        <ellipse key={i} cx="0" cy="-20" rx="9" ry="14" fill={i%2===0?"#F9CDD5":"#F4A7B9"} transform={`rotate(${a})`} />
      ))}
      <circle cx="0" cy="0" r="11" fill="#F4C2CA" />
      <circle cx="0" cy="0" r="6" fill="#E8909E" />
      <circle cx="0" cy="0" r="3" fill="#D4617A" />
    </g>
    <path d="M100 132 Q106 165 96 205" stroke="#7BAF7A" strokeWidth="2" fill="none" />
    <path d="M100 150 Q120 142 130 153 Q115 163 99 157Z" fill="#8EC88C" opacity="0.8" />
    <path d="M97 176 Q77 168 73 180 Q87 188 98 183Z" fill="#7BAF7A" opacity="0.7" />

    {/* TOP LEFT — Daisy */}
    <g transform="translate(178,42)" opacity="0.85">
      {[0,36,72,108,144,180,216,252,288,324].map((a,i) => (
        <ellipse key={i} cx="0" cy="-17" rx="5.5" ry="10" fill={i%2===0?"#FDE8AD":"#FAF0C4"} transform={`rotate(${a})`} />
      ))}
      <circle cx="0" cy="0" r="7.5" fill="#F5C842" />
      <circle cx="0" cy="0" r="3.5" fill="#E8A800" />
    </g>
    <path d="M178 60 Q173 88 163 118" stroke="#7BAF7A" strokeWidth="1.5" fill="none" />
    <path d="M171 80 Q155 74 152 84 Q164 90 172 86Z" fill="#8EC88C" opacity="0.7" />

    {/* TOP LEFT — Forget-me-nots */}
    {[[42,230],[68,258],[48,285]].map(([x,y],i) => (
      <g key={i} transform={`translate(${x},${y})`} opacity={0.75+i*0.03}>
        {[0,72,144,216,288].map((a,j) => (
          <ellipse key={j} cx="0" cy="-10" rx="4.5" ry="7.5" fill={j%2===0?"#A8C8F0":"#90B8E8"} transform={`rotate(${a})`} />
        ))}
        <circle cx="0" cy="0" r="3.5" fill="#FDE8AD" />
      </g>
    ))}

    {/* LEFT — Lavender sprigs */}
    <g transform="translate(32,360)" opacity="0.8">
      <path d="M0 0 Q4 -55 0 -110" stroke="#9B8EC4" strokeWidth="1.8" fill="none" />
      {[-75,-63,-51,-39,-27,-15,-3].map((y,i) => (
        <g key={i}>
          <ellipse cx="-6" cy={y} rx="4.5" ry="7.5" fill="#C4B0E0" opacity="0.85" transform={`rotate(-15,-6,${y})`} />
          <ellipse cx="6" cy={y-4} rx="4.5" ry="7.5" fill="#B8A0D8" opacity="0.85" transform={`rotate(15,6,${y-4})`} />
        </g>
      ))}
    </g>
    <g transform="translate(68,340)" opacity="0.68">
      <path d="M0 0 Q3 -42 0 -84" stroke="#9B8EC4" strokeWidth="1.4" fill="none" />
      {[-58,-47,-36,-25,-14,-3].map((y,i) => (
        <g key={i}>
          <ellipse cx="-5" cy={y} rx="3.5" ry="6" fill="#C4B0E0" opacity="0.8" transform={`rotate(-15,-5,${y})`} />
          <ellipse cx="5" cy={y-3} rx="3.5" ry="6" fill="#B8A0D8" opacity="0.8" transform={`rotate(15,5,${y-3})`} />
        </g>
      ))}
    </g>

    {/* TOP RIGHT — Peony */}
    <g transform="translate(1345,105)" opacity="0.9">
      {[0,40,80,120,160,200,240,280,320].map((a,i) => (
        <ellipse key={i} cx="0" cy="-46" rx="17" ry="27" fill={i%2===0?"#F7B8C8":"#F9C8D4"} transform={`rotate(${a})`} />
      ))}
      {[20,60,100,140,180,220,260,300,340].map((a,i) => (
        <ellipse key={i} cx="0" cy="-28" rx="12" ry="19" fill={i%2===0?"#FDDCE4":"#F7B8C8"} transform={`rotate(${a})`} />
      ))}
      {[10,50,90,130,170,210,250,290,330].map((a,i) => (
        <ellipse key={i} cx="0" cy="-15" rx="7" ry="11" fill="#FDE8EE" transform={`rotate(${a})`} />
      ))}
      <circle cx="0" cy="0" r="10" fill="#F9C8D4" />
      <circle cx="0" cy="0" r="5" fill="#F4A0B8" />
    </g>
    <path d="M1345 152 Q1355 192 1362 232" stroke="#7BAF7A" strokeWidth="2" fill="none" />
    <path d="M1349 172 Q1372 163 1378 175 Q1364 184 1348 179Z" fill="#8EC88C" opacity="0.8" />
    <path d="M1356 200 Q1334 191 1330 203 Q1344 211 1357 206Z" fill="#7BAF7A" opacity="0.7" />

    {/* TOP RIGHT — White daisies */}
    {[[1265,58],[1300,32]].map(([x,y],i) => (
      <g key={i} transform={`translate(${x},${y})`} opacity={0.85-i*0.1}>
        {[0,36,72,108,144,180,216,252,288,324].map((a,j) => (
          <ellipse key={j} cx="0" cy="-15" rx="5" ry="9.5" fill={j%2===0?"#FFFFFF":"#F4EFEA"} transform={`rotate(${a})`} />
        ))}
        <circle cx="0" cy="0" r="6.5" fill="#F5C842" />
        <circle cx="0" cy="0" r="3" fill="#E8A800" />
      </g>
    ))}

    {/* RIGHT — Anemone */}
    <g transform="translate(1415,290)" opacity="0.87">
      {[0,60,120,180,240,300].map((a,i) => (
        <ellipse key={i} cx="0" cy="-25" rx="11" ry="17" fill={i%2===0?"#E8C4E0":"#D4A8D0"} transform={`rotate(${a})`} />
      ))}
      <circle cx="0" cy="0" r="10" fill="#2C1A2E" />
      {[0,45,90,135,180,225,270,315].map((a,i) => (
        <circle key={i} cx={Math.cos(a*Math.PI/180)*6.5} cy={Math.sin(a*Math.PI/180)*6.5} r="1.4" fill="#C4B0E0" />
      ))}
      <circle cx="0" cy="0" r="3.5" fill="#1A0A1C" />
    </g>
    <path d="M1415 316 Q1424 356 1418 394" stroke="#7BAF7A" strokeWidth="1.5" fill="none" />

    {/* BOTTOM LEFT — Magnolia */}
    <g transform="translate(118,790)" opacity="0.9">
      {[0,60,120,180,240,300].map((a,i) => (
        <ellipse key={i} cx="0" cy="-38" rx="15" ry="27" fill={i%2===0?"#FDDCE8":"#F9C8D4"} transform={`rotate(${a})`} />
      ))}
      {[30,90,150,210,270,330].map((a,i) => (
        <ellipse key={i} cx="0" cy="-22" rx="9" ry="15" fill={i%2===0?"#FDE8EE":"#F9C8D4"} transform={`rotate(${a})`} />
      ))}
      <circle cx="0" cy="0" r="9" fill="#F4A0B8" />
      <circle cx="0" cy="0" r="4.5" fill="#E07090" />
    </g>
    <path d="M118 750 Q108 710 113 668" stroke="#7BAF7A" strokeWidth="2" fill="none" />
    <path d="M114 720 Q94 712 90 724 Q104 732 116 727Z" fill="#8EC88C" opacity="0.8" />
    <path d="M116 692 Q136 684 140 696 Q126 704 114 698Z" fill="#7BAF7A" opacity="0.7" />

    {/* BOTTOM LEFT — Wildflower stems */}
    <path d="M42 900 Q52 840 46 778 Q41 718 56 658" stroke="#7BAF7A" strokeWidth="1.4" fill="none" opacity="0.65" />
    <path d="M72 900 Q82 832 76 762" stroke="#7BAF7A" strokeWidth="1.4" fill="none" opacity="0.55" />
    {[[56,658,"#F4A7B9"],[46,720,"#FDE8AD"],[72,762,"#B8D4F4"]].map(([x,y,c],i) => (
      <g key={i} transform={`translate(${x},${y})`} opacity="0.78">
        {[0,72,144,216,288].map((a,j) => (
          <ellipse key={j} cx="0" cy="-9" rx="4" ry="7" fill={c} transform={`rotate(${a})`} />
        ))}
        <circle cx="0" cy="0" r="3.5" fill="#F5C842" />
      </g>
    ))}

    {/* BOTTOM RIGHT — Sunflower */}
    <g transform="translate(1332,828)" opacity="0.88">
      {[0,30,60,90,120,150,180,210,240,270,300,330].map((a,i) => (
        <ellipse key={i} cx="0" cy="-40" rx="11" ry="21" fill={i%2===0?"#F9D854":"#F4C830"} transform={`rotate(${a})`} />
      ))}
      <circle cx="0" cy="0" r="17" fill="#8B4513" />
      <circle cx="0" cy="0" r="12" fill="#6B3010" />
      {[0,30,60,90,120,150,180,210,240,270,300,330].map((a,i) => (
        <circle key={i} cx={Math.cos(a*Math.PI/180)*8} cy={Math.sin(a*Math.PI/180)*8} r="1.8" fill="#9B5523" />
      ))}
    </g>
    <path d="M1332 784 Q1322 742 1327 700" stroke="#7BAF7A" strokeWidth="2.5" fill="none" />
    <path d="M1328 753 Q1308 745 1304 757 Q1318 765 1330 760Z" fill="#8EC88C" opacity="0.8" />
    <path d="M1330 722 Q1350 714 1354 726 Q1340 734 1328 728Z" fill="#7BAF7A" opacity="0.7" />

    {/* BOTTOM RIGHT — Rose */}
    <g transform="translate(1413,710)" opacity="0.85">
      {[0,45,90,135,180,225,270,315].map((a,i) => (
        <ellipse key={i} cx="0" cy="-30" rx="11" ry="19" fill={i%2===0?"#F4A7B9":"#F7BCC8"} transform={`rotate(${a})`} />
      ))}
      {[22,67,112,157,202,247,292,337].map((a,i) => (
        <ellipse key={i} cx="0" cy="-17" rx="7" ry="12" fill={i%2===0?"#F9CDD5":"#F4A7B9"} transform={`rotate(${a})`} />
      ))}
      <circle cx="0" cy="0" r="8" fill="#F4C2CA" />
      <circle cx="0" cy="0" r="4" fill="#E8909E" />
    </g>

    {/* SCATTERED — top edge small blooms */}
    {[[310,38,"#D4B8E0"],[520,22,"#F4A7B9"],[740,32,"#A8D8B8"],[920,18,"#B8D4F4"],[1110,28,"#FDE8AD"]].map(([x,y,c],i) => (
      <g key={i} transform={`translate(${x},${y})`} opacity="0.68">
        {[0,72,144,216,288].map((a,j) => (
          <ellipse key={j} cx="0" cy="-11" rx="4.5" ry="8" fill={c} transform={`rotate(${a})`} />
        ))}
        <circle cx="0" cy="0" r="4" fill="#F5C842" />
      </g>
    ))}

    {/* SCATTERED — bottom edge small blooms */}
    {[[260,872,"#F7BCC8"],[480,882,"#D4B8E0"],[660,868,"#A8D8B8"],[840,878,"#FDE8AD"],[1040,865,"#B8D4F4"],[1220,875,"#F4A7B9"]].map(([x,y,c],i) => (
      <g key={i} transform={`translate(${x},${y})`} opacity="0.65">
        {[0,72,144,216,288].map((a,j) => (
          <ellipse key={j} cx="0" cy="-10" rx="4" ry="7.5" fill={c} transform={`rotate(${a})`} />
        ))}
        <circle cx="0" cy="0" r="3.5" fill="#F5C842" />
      </g>
    ))}

    {/* SCATTERED — bottom center white daisies */}
    {[[580,878],[760,888],[920,872]].map(([x,y],i) => (
      <g key={i} transform={`translate(${x},${y})`} opacity="0.62">
        {[0,36,72,108,144,180,216,252,288,324].map((a,j) => (
          <ellipse key={j} cx="0" cy="-9" rx="3.5" ry="6.5" fill={j%2===0?"#FFFFFF":"#F4EFEA"} transform={`rotate(${a})`} />
        ))}
        <circle cx="0" cy="0" r="4" fill="#F5C842" />
        <circle cx="0" cy="0" r="2" fill="#E8A800" />
      </g>
    ))}

    {/* Vines */}
    <path d="M190 8 Q500 -6 720 10 Q940 24 1200 6 Q1340 -2 1430 14" stroke="#8EC88C" strokeWidth="1.1" fill="none" opacity="0.38" />
    <path d="M80 896 Q380 880 620 893 Q860 904 1120 882 Q1300 870 1420 890" stroke="#7BAF7A" strokeWidth="1.1" fill="none" opacity="0.35" />
    <path d="M8 140 Q-4 360 7 560 Q18 740 4 888" stroke="#8EC88C" strokeWidth="1.1" fill="none" opacity="0.3" />
    <path d="M1436 90 Q1450 310 1437 520 Q1424 700 1438 858" stroke="#8EC88C" strokeWidth="1.1" fill="none" opacity="0.3" />

    {/* Small leaves on vines */}
    {[
      [240,14,12],[440,6,-10],[660,14,8],[890,6,-9],[1080,16,11],[1360,8,-8],
      [200,888,-10],[430,880,9],[680,892,-8],[910,884,11],[1150,876,-9],[1320,886,8]
    ].map(([x,y,r],i) => (
      <ellipse key={i} cx={x} cy={y} rx="9" ry="5.5" fill="#8EC88C" opacity="0.42" transform={`rotate(${r},${x},${y})`} />
    ))}
  </svg>
);

export default function AuthPage() {
  const [mode, setMode] = useState("login");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(false);
  const [sent, setSent] = useState(false);
  const [forgotMode, setForgotMode] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (forgotMode) {
      if (!email.trim()) {
        setError("Please enter your email address.");
        return;
      }

      setLoading(true);
      setError(null);

      try {
        const { error } = await supabase.auth.resetPasswordForEmail(email, {
          redirectTo: window.location.origin
        });
        if (error) setError(error.message);
        else setSent(true);
      } catch {
        setError("Something went wrong. Please try again.");
      }

      setLoading(false);
      return;
    }

    if (!email.trim() || !password.trim()) {
      setError("Please fill in all fields.");
      return;
    }

    if (password.length < 6) {
      setError("Password must be at least 6 characters.");
      return;
    }

    setLoading(true);
    setError(null);

    try {
      if (mode === "signup") {
        const { error } = await supabase.auth.signUp({ 
          email, 
          password 
        });
        if (error) setError(error.message);
        else setSent(true);
      } else {
        const { error } = await supabase.auth.signInWithPassword({
          email,
          password,
        });
        if (error) setError(error.message);
      }
    } catch {
      setError("Something went wrong. Please try again.");
    }

    setLoading(false);
  };

  return (
    <div className="auth-wrapper">
      <FloralBackground />

      <div className="auth-container">
        <div className="auth-header">
          <h1>Reign</h1>
          <p>Your private garden of memories</p>
        </div>

        {sent ? (
          <div className="card success">
            <p>
              {forgotMode
                ? "✓ Password reset email sent! Check your email and click the link to reset your password."
                : mode === "signup" 
                ? "✓ Account created! Please check your email to confirm your account."
                : "✓ Welcome back!"}
            </p>
            <button
              onClick={() => {
                setSent(false);
                setEmail("");
                setPassword("");
                setForgotMode(false);
                setMode("login");
              }}
            >
              Back to login
            </button>
          </div>
        ) : forgotMode ? (
          <form className="card" onSubmit={handleSubmit}>
            <h2>Reset Password</h2>
            <p style={{ textAlign: "center", color: "#B8B4B0", fontSize: "13px" }}>
              Enter your email address and we'll send you a link to reset your password.
            </p>
            <input
              type="email"
              placeholder="Email address"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              disabled={loading}
            />
            {error && <div className="error">{error}</div>}
            <button className="main-btn" disabled={loading}>
              {loading ? "Sending..." : "Send Reset Link"}
            </button>
            <p className="switch">
              Remember your password?
              <span onClick={() => { setForgotMode(false); setError(null); setEmail(""); }}>
                {" "}Sign in
              </span>
            </p>
          </form>
        ) : (
          <form className="card" onSubmit={handleSubmit}>
            <h2>{mode === "login" ? "Welcome back" : "Create your garden"}</h2>

            <input
              type="email"
              placeholder="Email address"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              disabled={loading}
            />

            <input
              type="password"
              placeholder="Password (6+ characters)"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              disabled={loading}
            />

            {error && <div className="error">{error}</div>}

            <button className="main-btn" disabled={loading}>
              {loading
                ? "Please wait..."
                : mode === "login"
                ? "Sign in"
                : "Create account"}
            </button>

            {mode === "login" && (
              <p className="switch">
                <span onClick={() => { setForgotMode(true); setError(null); setEmail(""); setPassword(""); }}>
                  Forgot Password?
                </span>
              </p>
            )}

            <p className="switch">
              {mode === "login" ? "No account?" : "Have an account?"}
              <span
                onClick={() => {
                  setMode(mode === "login" ? "signup" : "login");
                  setError(null);
                  setEmail("");
                  setPassword("");
                }}
              >
                {mode === "login" ? " Sign up" : " Sign in"}
              </span>
            </p>

            {mode === "signup" && (
              <p className="privacy">
                Your garden is private. Only you can see your entries.
              </p>
            )}
          </form>
        )}
      </div>

      <style>{`
      @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:wght@400;600&display=swap');

      * {
        box-sizing: border-box;
      }

      .auth-wrapper {
        min-height: 100vh;
        display: flex;
        align-items: center;
        justify-content: center;
        padding: 24px;
        background: linear-gradient(160deg,#FDFCFA,#FAF8F5,#F8FAF8);
        font-family: system-ui, sans-serif;
        position: relative;
        overflow: hidden;
      }

      .auth-container {
        width: 100%;
        max-width: 420px;
        position: relative;
        z-index: 1;
      }

      .auth-header {
        text-align: center;
        margin-bottom: 32px;
      }

      .auth-header h1 {
        font-family: 'Playfair Display', serif;
        font-size: 28px;
        margin: 0;
      }

      .auth-header p {
        color: #B8B4B0;
        font-size: 14px;
        margin-top: 6px;
      }

      .card {
        background: white;
        padding: 28px;
        border-radius: 22px;
        box-shadow: 0 10px 40px rgba(0,0,0,0.07);
        display: flex;
        flex-direction: column;
        gap: 14px;
      }

      .card h2 {
        text-align: center;
        margin-bottom: 6px;
      }

      input {
        width: 100%;
        padding: 13px 15px;
        border-radius: 14px;
        border: 1.5px solid #E8E4E0;
        background: #FAFAF8;
        font-size: 14px;
        outline: none;
      }

      input::placeholder {
        color: #C8C4C0;
      }

      .main-btn {
        margin-top: 6px;
        padding: 14px;
        border: none;
        border-radius: 14px;
        background: #1C1A18;
        color: white;
        font-weight: 600;
        cursor: pointer;
      }

      .main-btn:disabled {
        opacity: 0.7;
        cursor: default;
      }

      .error {
        background: #FEF4F4;
        border: 1px solid #F4C4C4;
        color: #E07070;
        font-size: 13px;
        padding: 10px;
        border-radius: 10px;
        text-align: center;
      }

      .switch {
        text-align: center;
        font-size: 13px;
        color: #B8B4B0;
      }

      .switch span {
        color: #C8908A;
        cursor: pointer;
        text-decoration: underline;
        font-weight: 500;
      }

      .privacy {
        text-align: center;
        font-size: 12px;
        color: #B8B4B0;
      }

      .success {
        text-align: center;
      }

      .success button {
        margin-top: 10px;
        background: none;
        border: none;
        color: #C8908A;
        text-decoration: underline;
        cursor: pointer;
      }
      `}</style>
    </div>
  );
}
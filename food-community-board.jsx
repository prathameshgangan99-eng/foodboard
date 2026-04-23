import { useState } from "react";

const INITIAL_POSTS = [
  { id: 1, name: "Maria K.", avatar: "🧑‍🍳", title: "Homemade Lasagna 🍝", desc: "Made a huge tray, way too much for me! Feeds 4. Pickup today only.", price: 4.00, original: 12.00, category: "Meals", location: "Oak Street, Downtown", time: "15 min ago", contact: "maria@email.com", pinned: true },
  { id: 2, name: "Ben T.", avatar: "👨‍🌾", title: "Sourdough Half Loaf 🍞", desc: "Baked yesterday, still super fresh. Just can't finish it all.", price: 1.50, original: 6.00, category: "Bread", location: "Pine Ave, Midtown", time: "1 hr ago", contact: "ben@email.com", pinned: false },
  { id: 3, name: "Yuki M.", avatar: "👩‍🍳", title: "Veggie Stir Fry for 2 🥦", desc: "Fresh tofu + veg with soy glaze. Cooked this morning, collecting dust!", price: 2.00, original: 8.00, category: "Meals", location: "Elm Rd, Eastside", time: "2 hrs ago", contact: "yuki@email.com", pinned: false },
  { id: 4, name: "Priya R.", avatar: "🧕", title: "Mango Smoothies x3 🥭", desc: "Three 300ml bottles, made fresh today. Must go by evening!", price: 3.00, original: 9.00, category: "Drinks", location: "Maple Blvd, Westside", time: "3 hrs ago", contact: "priya@email.com", pinned: false },
  { id: 5, name: "Jake L.", avatar: "🧑‍🎤", title: "Choc Chip Cookies (dozen) 🍪", desc: "Baked a double batch — please take these off my hands!", price: 2.50, original: 7.00, category: "Baked", location: "Cedar Lane, Uptown", time: "4 hrs ago", contact: "jake@email.com", pinned: false },
];

const CATEGORIES = ["All", "Meals", "Bread", "Baked", "Drinks", "Snacks"];
const EMOJIS = ["🍱", "🍕", "🥗", "🍰", "🍞", "🥘", "🥤", "🍜", "🍪", "🥭"];

const pct = (o, p) => Math.round((1 - p / o) * 100);

const COLORS = {
  Meals: { bg: "#fff3e0", accent: "#fb8c00" },
  Bread: { bg: "#fce4ec", accent: "#e91e63" },
  Baked: { bg: "#f3e5f5", accent: "#9c27b0" },
  Drinks: { bg: "#e3f2fd", accent: "#1976d2" },
  Snacks: { bg: "#e8f5e9", accent: "#388e3c" },
  default: { bg: "#fafafa", accent: "#FF6B35" },
};

export default function App() {
  const [posts, setPosts] = useState(INITIAL_POSTS);
  const [activeCategory, setActiveCategory] = useState("All");
  const [search, setSearch] = useState("");
  const [showForm, setShowForm] = useState(false);
  const [contactPost, setContactPost] = useState(null);
  const [toast, setToast] = useState(null);
  const [message, setMessage] = useState("");
  const [form, setForm] = useState({ name: "", title: "", desc: "", price: "", original: "", category: "Meals", location: "", contact: "", emoji: "🍱" });

  const filtered = posts.filter(p =>
    (activeCategory === "All" || p.category === activeCategory) &&
    (p.title.toLowerCase().includes(search.toLowerCase()) || p.desc.toLowerCase().includes(search.toLowerCase()) || p.location.toLowerCase().includes(search.toLowerCase()))
  );

  const sorted = [...filtered].sort((a, b) => b.pinned - a.pinned);

  const triggerToast = (msg) => { setToast(msg); setTimeout(() => setToast(null), 2800); };

  const handlePost = () => {
    if (!form.name || !form.title || !form.price || !form.original || !form.location || !form.contact) return triggerToast("⚠️ Please fill in all fields!");
    const newPost = { ...form, id: Date.now(), avatar: "😊", price: parseFloat(form.price), original: parseFloat(form.original), time: "just now", pinned: false };
    setPosts(p => [newPost, ...p]);
    setShowForm(false);
    setForm({ name: "", title: "", desc: "", price: "", original: "", category: "Meals", location: "", contact: "", emoji: "🍱" });
    triggerToast("🎉 Your post is live on the board!");
  };

  const handleSend = () => {
    if (!message.trim()) return;
    triggerToast(`✉️ Message sent to ${contactPost.name}!`);
    setContactPost(null);
    setMessage("");
  };

  const col = (cat) => COLORS[cat] || COLORS.default;

  return (
    <div style={{ fontFamily: "'Nunito', sans-serif", minHeight: "100vh", background: "#FFFDF7" }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Nunito:wght@400;600;700;800;900&family=Fraunces:ital,wght@0,700;1,600&display=swap');
        * { box-sizing: border-box; margin: 0; padding: 0; }
        .input { width: 100%; border: 2px solid #ede7da; border-radius: 12px; padding: 10px 14px; font-family: inherit; font-size: 14px; outline: none; transition: border 0.2s; background: #fffdf7; }
        .input:focus { border-color: #FF6B35; }
        .btn { border: none; border-radius: 12px; padding: 10px 20px; font-family: inherit; font-weight: 800; font-size: 14px; cursor: pointer; transition: all 0.15s; }
        .btn-orange { background: #FF6B35; color: white; } .btn-orange:hover { background: #e55a25; transform: scale(1.03); }
        .btn-outline { background: white; color: #FF6B35; border: 2px solid #FF6B35; } .btn-outline:hover { background: #fff3ee; }
        .post-card { background: white; border-radius: 20px; border: 2px solid #f5ede0; transition: box-shadow 0.2s, transform 0.2s; overflow: hidden; }
        .post-card:hover { box-shadow: 0 8px 28px rgba(255,107,53,0.12); transform: translateY(-3px); }
        .cat-chip { border: none; border-radius: 50px; padding: 7px 16px; font-family: inherit; font-weight: 700; font-size: 13px; cursor: pointer; transition: all 0.15s; }
        .modal-bg { position: fixed; inset: 0; background: rgba(30,20,10,0.45); backdrop-filter: blur(5px); z-index: 100; display: flex; align-items: center; justify-content: center; padding: 20px; }
        .modal { background: white; border-radius: 24px; padding: 32px; width: 100%; max-width: 480px; max-height: 92vh; overflow-y: auto; }
        .toast { position: fixed; bottom: 28px; left: 50%; transform: translateX(-50%); background: #1a1210; color: white; border-radius: 50px; padding: 13px 28px; font-weight: 800; font-size: 14px; z-index: 300; animation: fadeUp 0.3s; white-space: nowrap; }
        @keyframes fadeUp { from { opacity:0; transform: translateX(-50%) translateY(12px); } to { opacity:1; transform: translateX(-50%) translateY(0); } }
        .pin-badge { background: #FFD600; color: #7a5c00; font-size: 11px; font-weight: 900; border-radius: 8px; padding: 3px 8px; }
        .save-badge { background: #22c55e; color: white; font-size: 12px; font-weight: 900; border-radius: 8px; padding: 3px 9px; }
      `}</style>

      {/* Header */}
      <header style={{ background: "white", borderBottom: "2px solid #f5ede0", position: "sticky", top: 0, zIndex: 50 }}>
        <div style={{ maxWidth: 860, margin: "0 auto", padding: "14px 20px", display: "flex", alignItems: "center", gap: 14, flexWrap: "wrap" }}>
          <div style={{ flex: "0 0 auto" }}>
            <div style={{ fontFamily: "'Fraunces', serif", fontSize: 24, color: "#FF6B35", fontWeight: 700, lineHeight: 1 }}>🌿 FoodBoard</div>
            <div style={{ fontSize: 10, color: "#bbb", fontWeight: 700, letterSpacing: 1.5 }}>COMMUNITY · FOOD · SHARING</div>
          </div>
          <input className="input" value={search} onChange={e => setSearch(e.target.value)} placeholder="🔍 Search by food, location..." style={{ flex: 1, minWidth: 150 }} />
          <button className="btn btn-orange" onClick={() => setShowForm(true)}>+ Post Food</button>
        </div>
      </header>

      <main style={{ maxWidth: 860, margin: "0 auto", padding: "28px 20px" }}>

        {/* Banner */}
        <div style={{ background: "linear-gradient(135deg, #FF6B35, #ffb347)", borderRadius: 22, padding: "24px 28px", marginBottom: 28, color: "white", display: "flex", gap: 20, flexWrap: "wrap", alignItems: "center", justifyContent: "space-between" }}>
          <div>
            <div style={{ fontFamily: "'Fraunces', serif", fontSize: 26, fontWeight: 700, lineHeight: 1.25 }}>Your neighbourhood<br />food board 📌</div>
            <div style={{ marginTop: 8, opacity: 0.88, fontSize: 13 }}>Post what you can't finish · Contact sellers directly</div>
          </div>
          <div style={{ display: "flex", gap: 22, flexWrap: "wrap" }}>
            {[["📌", posts.length, "Posts"], ["🤝", "127", "Connects"], ["🌍", "340kg", "Saved"]].map(([e, v, l]) => (
              <div key={l} style={{ textAlign: "center" }}>
                <div style={{ fontSize: 20 }}>{e}</div>
                <div style={{ fontWeight: 900, fontSize: 18 }}>{v}</div>
                <div style={{ fontSize: 11, opacity: 0.8 }}>{l}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Category filters */}
        <div style={{ display: "flex", gap: 8, flexWrap: "wrap", marginBottom: 24 }}>
          {CATEGORIES.map(c => {
            const cc = COLORS[c] || { bg: "#f5ede0", accent: "#FF6B35" };
            const active = activeCategory === c;
            return (
              <button key={c} className="cat-chip" onClick={() => setActiveCategory(c)}
                style={{ background: active ? cc.accent : cc.bg, color: active ? "white" : cc.accent }}>
                {c}
              </button>
            );
          })}
        </div>

        {/* Posts */}
        {sorted.length === 0 ? (
          <div style={{ textAlign: "center", padding: "60px 0", color: "#ccc" }}>
            <div style={{ fontSize: 48 }}>📭</div>
            <div style={{ fontWeight: 800, marginTop: 10 }}>No posts yet in this category</div>
          </div>
        ) : (
          <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
            {sorted.map(p => {
              const cc = col(p.category);
              return (
                <div key={p.id} className="post-card" style={{ borderColor: p.pinned ? "#FFD600" : "#f5ede0" }}>
                  <div style={{ display: "flex", gap: 0 }}>
                    {/* Color strip */}
                    <div style={{ width: 8, background: cc.accent, flexShrink: 0, borderRadius: "0 0 0 0" }} />
                    <div style={{ flex: 1, padding: "18px 20px" }}>
                      <div style={{ display: "flex", alignItems: "flex-start", gap: 12, flexWrap: "wrap" }}>
                        {/* Avatar */}
                        <div style={{ width: 48, height: 48, background: cc.bg, borderRadius: 14, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 26, flexShrink: 0 }}>{p.avatar}</div>
                        <div style={{ flex: 1, minWidth: 160 }}>
                          <div style={{ display: "flex", gap: 8, alignItems: "center", flexWrap: "wrap", marginBottom: 2 }}>
                            {p.pinned && <span className="pin-badge">📌 Pinned</span>}
                            <span style={{ background: cc.bg, color: cc.accent, fontSize: 11, fontWeight: 800, borderRadius: 8, padding: "2px 8px" }}>{p.category}</span>
                          </div>
                          <div style={{ fontWeight: 900, fontSize: 17, color: "#1a1210", lineHeight: 1.2 }}>{p.title}</div>
                          <div style={{ fontSize: 12, color: "#aaa", marginTop: 2 }}>by <strong style={{ color: "#666" }}>{p.name}</strong> · {p.time}</div>
                        </div>
                        {/* Price */}
                        <div style={{ textAlign: "right", flexShrink: 0 }}>
                          <div style={{ fontWeight: 900, fontSize: 22, color: "#FF6B35" }}>${p.price.toFixed(2)}</div>
                          <div style={{ fontSize: 11, color: "#ccc", textDecoration: "line-through" }}>${p.original.toFixed(2)}</div>
                          <span className="save-badge">-{pct(p.original, p.price)}%</span>
                        </div>
                      </div>

                      <p style={{ fontSize: 14, color: "#555", margin: "10px 0 12px", lineHeight: 1.5 }}>{p.desc}</p>

                      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", flexWrap: "wrap", gap: 10 }}>
                        <div style={{ fontSize: 13, color: "#888" }}>📍 {p.location}</div>
                        <button className="btn btn-orange" style={{ padding: "9px 20px" }} onClick={() => setContactPost(p)}>
                          ✉️ Contact {p.name.split(" ")[0]}
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </main>

      {/* Post Food Modal */}
      {showForm && (
        <div className="modal-bg" onClick={e => e.target === e.currentTarget && setShowForm(false)}>
          <div className="modal">
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 22 }}>
              <div style={{ fontFamily: "'Fraunces', serif", fontSize: 22, color: "#FF6B35", fontWeight: 700 }}>Post Your Food 📌</div>
              <button onClick={() => setShowForm(false)} style={{ background: "none", border: "none", fontSize: 22, cursor: "pointer", color: "#bbb" }}>✕</button>
            </div>
            <div style={{ display: "flex", flexDirection: "column", gap: 13 }}>
              {[["Your name", "name", "text", "e.g. Maria K."], ["Food title", "title", "text", "e.g. Leftover pasta 🍝"], ["Original price ($)", "original", "number", "e.g. 10.00"], ["Selling price ($)", "price", "number", "e.g. 3.00"], ["Location / Area", "location", "text", "e.g. Oak St, Downtown"], ["Your email / phone", "contact", "text", "e.g. your@email.com"]].map(([label, key, type, ph]) => (
                <div key={key}>
                  <label style={{ fontSize: 12, fontWeight: 800, display: "block", marginBottom: 5, color: "#888", textTransform: "uppercase", letterSpacing: 0.5 }}>{label}</label>
                  <input className="input" type={type} placeholder={ph} value={form[key]} onChange={e => setForm(f => ({ ...f, [key]: e.target.value }))} />
                </div>
              ))}
              <div>
                <label style={{ fontSize: 12, fontWeight: 800, display: "block", marginBottom: 5, color: "#888", textTransform: "uppercase", letterSpacing: 0.5 }}>Category</label>
                <select className="input" value={form.category} onChange={e => setForm(f => ({ ...f, category: e.target.value }))}>
                  {["Meals", "Bread", "Baked", "Drinks", "Snacks"].map(c => <option key={c}>{c}</option>)}
                </select>
              </div>
              <div>
                <label style={{ fontSize: 12, fontWeight: 800, display: "block", marginBottom: 8, color: "#888", textTransform: "uppercase", letterSpacing: 0.5 }}>Pick an emoji</label>
                <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
                  {EMOJIS.map(e => (
                    <button key={e} onClick={() => setForm(f => ({ ...f, emoji: e }))} style={{ fontSize: 22, background: form.emoji === e ? "#fff3ee" : "#fafafa", border: `2px solid ${form.emoji === e ? "#FF6B35" : "#ede7da"}`, borderRadius: 10, padding: "6px 8px", cursor: "pointer" }}>{e}</button>
                  ))}
                </div>
              </div>
              <div>
                <label style={{ fontSize: 12, fontWeight: 800, display: "block", marginBottom: 5, color: "#888", textTransform: "uppercase", letterSpacing: 0.5 }}>Description</label>
                <textarea className="input" placeholder="Tell people about your food — how fresh, how much, any conditions..." rows={3} value={form.desc} onChange={e => setForm(f => ({ ...f, desc: e.target.value }))} style={{ resize: "none" }} />
              </div>
              <button className="btn btn-orange" onClick={handlePost} style={{ width: "100%", padding: 14, fontSize: 16, marginTop: 4, borderRadius: 14 }}>📌 Pin to Board</button>
            </div>
          </div>
        </div>
      )}

      {/* Contact Modal */}
      {contactPost && (
        <div className="modal-bg" onClick={e => e.target === e.currentTarget && setContactPost(null)}>
          <div className="modal" style={{ maxWidth: 420 }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 20 }}>
              <div style={{ fontFamily: "'Fraunces', serif", fontSize: 20, color: "#FF6B35", fontWeight: 700 }}>Contact Seller ✉️</div>
              <button onClick={() => setContactPost(null)} style={{ background: "none", border: "none", fontSize: 22, cursor: "pointer", color: "#bbb" }}>✕</button>
            </div>
            <div style={{ background: "#fff8f3", borderRadius: 14, padding: "14px 16px", marginBottom: 18 }}>
              <div style={{ fontWeight: 800 }}>{contactPost.title}</div>
              <div style={{ fontSize: 13, color: "#888", marginTop: 4 }}>by {contactPost.name} · 📍 {contactPost.location}</div>
              <div style={{ marginTop: 8, fontSize: 14 }}>
                <span style={{ fontWeight: 900, color: "#FF6B35", fontSize: 18 }}>${contactPost.price.toFixed(2)}</span>
                <span style={{ color: "#ccc", textDecoration: "line-through", marginLeft: 8, fontSize: 13 }}>${contactPost.original.toFixed(2)}</span>
              </div>
            </div>
            <label style={{ fontSize: 12, fontWeight: 800, display: "block", marginBottom: 6, color: "#888", textTransform: "uppercase", letterSpacing: 0.5 }}>Your message</label>
            <textarea className="input" rows={4} placeholder={`Hi ${contactPost.name.split(" ")[0]}, I'm interested in your ${contactPost.title.split(" ")[0]} listing...`} value={message} onChange={e => setMessage(e.target.value)} style={{ resize: "none", marginBottom: 14 }} />
            <div style={{ fontSize: 12, color: "#bbb", marginBottom: 14 }}>📧 Will be sent to: {contactPost.contact}</div>
            <div style={{ display: "flex", gap: 10 }}>
              <button className="btn btn-outline" onClick={() => setContactPost(null)} style={{ flex: 1 }}>Cancel</button>
              <button className="btn btn-orange" onClick={handleSend} style={{ flex: 2 }}>Send Message 🚀</button>
            </div>
          </div>
        </div>
      )}

      {toast && <div className="toast">{toast}</div>}
    </div>
  );
}

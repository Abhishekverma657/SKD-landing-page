import React, { useEffect, useState } from 'react';

/* ── Scroll Reveal ── */
function useReveal() {
  useEffect(() => {
    const obs = new IntersectionObserver(
      entries => entries.forEach(e => { if (e.isIntersecting) e.target.classList.add('visible'); }),
      { threshold: 0.08 }
    );
    document.querySelectorAll('.reveal').forEach(el => obs.observe(el));
    return () => obs.disconnect();
  }, []);
}

/* ══════════════════════════════════════
   ENROLL MODAL
══════════════════════════════════════ */
function EnrollModal({ course, onClose }) {
  const [form, setForm] = useState({ name:'', phone:'', email:'', city:'', course: course || '' });
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    document.body.style.overflow = 'hidden';
    return () => { document.body.style.overflow = ''; };
  }, []);

  const handleChange = e => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = e => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div className="modal-overlay" onClick={e => e.target === e.currentTarget && onClose()}>
      <div className="modal-box">
        <button className="modal-close" onClick={onClose}>✕</button>

        {!submitted ? (
          <>
            <div className="modal-header">
              <div className="live-badge" style={{ marginBottom:'12px' }}>SKD Xpress</div>
              <h3>Enroll Now</h3>
              <p>Fill in your details and we'll get back to you within 24 hours.</p>
            </div>

            <form onSubmit={handleSubmit} className="enroll-form">
              <div className="form-group">
                <label>Full Name *</label>
                <input name="name" type="text" placeholder="Enter your full name" value={form.name} onChange={handleChange} required />
              </div>
              <div className="form-group">
                <label>Phone Number *</label>
                <input name="phone" type="tel" placeholder="+91 XXXXX XXXXX" value={form.phone} onChange={handleChange} required />
              </div>
              <div className="form-group">
                <label>Email Address</label>
                <input name="email" type="email" placeholder="your@email.com" value={form.email} onChange={handleChange} />
              </div>
              <div className="form-group">
                <label>City</label>
                <input name="city" type="text" placeholder="Your city" value={form.city} onChange={handleChange} />
              </div>
              <div className="form-group">
                <label>Select Course *</label>
                <select name="course" value={form.course} onChange={handleChange} required>
                  <option value="">-- Choose a course --</option>
                  <option value="Course 1 — LIVE + CBT (₹9,999)">Course 1 — LIVE + CBT (₹9,999)</option>
                  <option value="Course 2 — Only CBT (₹6,999)">Course 2 — Only CBT (₹6,999)</option>
                  <option value="Course 3 — Only LIVE (₹4,999)">Course 3 — Only LIVE (₹4,999)</option>
                </select>
              </div>
              <button type="submit" className="btn btn-yellow form-submit-btn">
                Submit Enrollment →
              </button>
            </form>
          </>
        ) : (
          <div className="form-success">
            <div className="success-icon">🎉</div>
            <h3>You're In!</h3>
            <p>Thank you, <strong>{form.name}</strong>! Our team will call you on <strong>{form.phone}</strong> within 24 hours to complete your enrollment.</p>
            <p style={{ marginTop:'8px', fontSize:'13px', color:'var(--grey)' }}>📞 Call us directly: 9129888361/2</p>
            <button className="btn btn-yellow" style={{ marginTop:'24px', width:'100%', justifyContent:'center' }} onClick={onClose}>
              Close
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

/* ══════════════════════════════════════
   MAIN APP
══════════════════════════════════════ */
export default function App() {
  useReveal();
  const [modal, setModal] = useState(null); // null | course name string

  const openModal = (course = '') => setModal(course);
  const closeModal = () => setModal(null);

  return (
    <>
      {/* ═══════════ ENROLL MODAL ═══════════ */}
      {modal !== null && <EnrollModal course={modal} onClose={closeModal} />}

      {/* ═══════════ NAVBAR ═══════════ */}
      <nav>
        <div className="wrap">
          <div className="logo">
            SKD <span className="logo-xpress">Xpress</span>
          </div>
          <div className="nav-links">
            <a href="#plans">Plans</a>
            <a href="#compare">Compare</a>
            <a href="#why">Why Us</a>
            <a href="#contact">Contact</a>
          </div>
          <div className="nav-actions">
            <a href="tel:9129888361" className="btn btn-outline nav-enquiry">📞 <span className="nav-text">Enquiry</span></a>
            <button onClick={() => openModal()} className="btn btn-yellow nav-enroll">Enroll <span className="nav-text">Now →</span></button>
          </div>
        </div>
      </nav>

      {/* ═══════════ HERO ═══════════ */}
      <header className="hero">
        <div className="particles">
          {[...Array(6)].map((_, i) => <div key={i} className="particle" />)}
        </div>

        <div className="wrap hero-grid" style={{ position:'relative', zIndex:1 }}>
          {/* LEFT */}
          <div className="reveal">
            <span className="eyebrow" style={{ marginBottom:'16px', display:'flex' }}>
              NEET UG 2027
            </span>
            <div className="live-badge" style={{ marginBottom:'18px' }}>LIVE</div>
            <h1>
              Learn from Home,<br /> Crack NEET with <span className="hl-yellow">Confidence</span>
            </h1>
            <p className="sub">
              India's Complete Digital Learning Program for NEET Aspirants.
            </p>
            <div className="hero-cta">
              <button onClick={() => openModal()} className="btn btn-yellow" style={{ fontSize:'16px', padding:'14px 30px' }}>
                Enroll Now →
              </button>
              <a href="#compare" className="btn btn-outline" style={{ fontSize:'15px', padding:'13px 26px' }}>
                Compare Courses
              </a>
            </div>
            <div className="hero-badges">
              <span className="hero-badge-pill">🎓 12th Passout</span>
              <span className="hero-badge-pill">🔁 Repeaters</span>
              <span className="hero-badge-pill">📱 CBT Tests</span>
            </div>
            <div className="pulse-wrap">
              <svg viewBox="0 0 600 70" preserveAspectRatio="none">
                <path className="pulse-line" d="M0,35 L130,35 L158,8 L186,62 L214,35 L600,35" />
              </svg>
            </div>
          </div>

          {/* RIGHT — stat card */}
          <div className="hero-card">
            <div className="hero-card-badge">📋 Program Details</div>
            <div style={{ marginBottom:'20px' }}>
              <div className="live-badge" style={{ marginBottom:'8px' }}>LIVE + CBT</div>
              <p style={{ fontSize:'13px', color:'var(--grey)', marginTop:'4px' }}>SKD Xpress — Online NEET Program</p>
            </div>
            <div className="hero-stat"><span className="label">🕙 Class Timing</span><span className="val">10:00 AM – 2:00 PM</span></div>
            <div className="hero-stat"><span className="label">📅 Class Days</span><span className="val">Mon – Sat</span></div>
            <div className="hero-stat"><span className="label">🎯 Syllabus Target</span><span className="val">20 Feb 2027</span></div>
            <div className="hero-stat"><span className="label">💰 Starting Fee</span><span className="val" style={{ color:'var(--navy)', fontWeight:'800' }}>₹4,999</span></div>
            <div className="hero-stat"><span className="label">📱 Mode</span><span className="val">100% Online</span></div>
            <button onClick={() => openModal()} className="btn btn-yellow" style={{ width:'100%', justifyContent:'center', marginTop:'20px' }}>
              Enroll Now →
            </button>
          </div>
        </div>

        <div className="hero-wave">
          <svg viewBox="0 0 1440 70" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="none" style={{ height:'70px' }}>
            <path d="M0,0 C360,70 1080,0 1440,55 L1440,70 L0,70 Z" fill="var(--sky)" />
          </svg>
        </div>
      </header>

      {/* ═══════════ PLANS ═══════════ */}
      <section id="plans">
        <div className="wrap">
          <div className="section-head reveal">
            <span className="eyebrow">Choose Your Learning Plan</span>
            <h2>Three ways to prepare.<br />One goal — MBBS.</h2>
            <p>Pick the plan that matches how you learn — full guidance or focused practice.</p>
          </div>

          <div className="plans">
            {/* Course 1 — FEATURED */}
            <div className="plan featured reveal reveal-delay-1">
              <div className="plan-top-tag">
                <span className="plan-tag bright">Course 1</span>
                <span className="feat-label">⭐ Most Complete</span>
              </div>
              <h3 className="light-text">LIVE Classes + CBT Test Series</h3>
              <p className="desc light-text">Complete NEET prep — includes everything you need.</p>
              <div className="price light-text">₹9,999</div>
              <ul className="plan-features light-text">
                <li>Daily LIVE Interactive Classes</li>
                <li>High Quality Class Notes (PDF)</li>
                <li>NEET Previous Year Question Practice Sheets</li>
                <li>Full Access to NEET Yoddha Test Series (CBT)</li>
                <li>Subject-wise Daily Practice Papers</li>
                <li>24×7 One-to-One Doubt Support</li>
                <li>NCERT Books (PDF)</li>
                <li>Free Offline Grand Test after Syllabus</li>
              </ul>
              <div className="plan-best light-text">
                <b>Best for</b>First-time aspirants, Class XI–XII, Droppers
              </div>
              <button onClick={() => openModal('Course 1 — LIVE + CBT (₹9,999)')} className="btn btn-yellow">
                Enroll Now →
              </button>
            </div>

            {/* Course 2 */}
            <div className="plan reveal reveal-delay-2">
              <div className="plan-top-tag">
                <span className="plan-tag light">Course 2</span>
              </div>
              <h3 className="dark-text">Only CBT Test Series</h3>
              <p className="desc dark-text">Practice like the real NEET exam.</p>
              <div className="price dark-text">₹6,999</div>
              <ul className="plan-features dark-text">
                <li>Computer-Based Tests (CBT)</li>
                <li>NEET Pattern Tests</li>
                <li>Chapter-wise &amp; Full Syllabus Tests</li>
                <li>Grand Mock Tests</li>
                <li>Detailed Performance Analysis</li>
                <li>Rank Prediction</li>
                <li>Video Solutions</li>
              </ul>
              <div className="plan-best dark-text">
                <b>Best for</b>Coaching/school students, self-study aspirants
              </div>
              <button onClick={() => openModal('Course 2 — Only CBT (₹6,999)')} className="btn btn-navy">
                Enroll Now →
              </button>
            </div>

            {/* Course 3 */}
            <div className="plan reveal reveal-delay-3">
              <div className="plan-top-tag">
                <span className="plan-tag light">Course 3</span>
              </div>
              <h3 className="dark-text">Only LIVE Classes</h3>
              <p className="desc dark-text">Learn with expert faculty.</p>
              <div className="price dark-text">₹4,999</div>
              <ul className="plan-features dark-text">
                <li>Daily LIVE Classes</li>
                <li>Concept Building from Basics</li>
                <li>Class Notes PDF</li>
                <li>NEET PYQ Practice Sheets</li>
                <li>Subject-wise DPPs</li>
                <li>24×7 One-to-One Doubt Support</li>
                <li>NCERT PDF Notes</li>
              </ul>
              <div className="plan-best dark-text">
                <b>Best for</b>Conceptual learners, freshers, repeaters
              </div>
              <button onClick={() => openModal('Course 3 — Only LIVE (₹4,999)')} className="btn btn-navy">
                Enroll Now →
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* ═══════════ SCHEDULE ═══════════ */}
      <div className="schedule">
        <div className="wrap sched-grid">
          <div className="sched-item reveal">
            <div className="icon">🕙</div>
            <div className="label">Class Timing</div>
            <div className="value">10 AM – 2 PM</div>
          </div>
          <div className="sched-item reveal reveal-delay-1">
            <div className="icon">📅</div>
            <div className="label">Class Days</div>
            <div className="value">Monday – Saturday</div>
          </div>
          <div className="sched-item reveal reveal-delay-2">
            <div className="icon">🎯</div>
            <div className="label">Syllabus Completion</div>
            <div className="value">20 Feb 2027</div>
          </div>
        </div>
      </div>

      {/* ═══════════ COMPARE ═══════════ */}
      <section id="compare">
        <div className="wrap">
          <div className="section-head reveal">
            <span className="eyebrow">Feature Comparison</span>
            <h2>See exactly what's included</h2>
          </div>
          <div className="table-wrap reveal">
            <table>
              <thead>
                <tr>
                  <th>Feature</th>
                  <th className="col-feat">LIVE + CBT</th>
                  <th>Only CBT</th>
                  <th>Only LIVE</th>
                </tr>
              </thead>
              <tbody>
                {[
                  ['LIVE Interactive Classes',     true,  false, true ],
                  ['Class Notes PDF',              true,  false, true ],
                  ['NEET PYQ Practice Sheets',     true,  false, true ],
                  ['Subject-wise DPPs',            true,  false, true ],
                  ['CBT Yoddha Test Series',       true,  true,  false],
                  ['Chapter-wise Tests',           true,  true,  false],
                  ['Full Syllabus Tests',          true,  true,  false],
                  ['Video Solutions',              true,  true,  false],
                  ['24×7 Doubt Support',           true,  false, true ],
                  ['NCERT PDF',                    true,  false, true ],
                  ['Free Offline Grand Test',      true,  false, false],
                  ['Performance Analysis',         true,  true,  false],
                ].map(([feat, a, b, c]) => (
                  <tr key={feat}>
                    <td>{feat}</td>
                    <td className={a ? 'yes' : 'no'}>{a ? '✔' : '✕'}</td>
                    <td className={b ? 'yes' : 'no'}>{b ? '✔' : '✕'}</td>
                    <td className={c ? 'yes' : 'no'}>{c ? '✔' : '✕'}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* ═══════════ WHY US ═══════════ */}
      <section id="why">
        <div className="wrap">
          <div className="section-head reveal">
            <span className="eyebrow">Why SKD Xpress</span>
            <h2>Built for serious NEET aspirants</h2>
          </div>
          <div className="why-grid">
            {[
              ['01','Experienced NEET Faculty'],
              ['02','Latest NEET Pattern Preparation'],
              ['03','Concept + Practice + Revision'],
              ['04','Computer-Based Test Experience'],
              ['05','Complete Performance Analysis'],
              ['06','Personalized Doubt Solving'],
              ['07','Affordable Course Fees'],
              ['08','Study Anytime, Anywhere'],
            ].map(([num, text], i) => (
              <div key={num} className={`why-item reveal reveal-delay-${(i%3)+1}`}>
                <span className="num">{num}</span>{text}
              </div>
            ))}
          </div>
        </div>
      </section>



      {/* ═══════════ CTA FINAL ═══════════ */}
      <div className="cta-final" id="contact">
        <div className="wrap reveal">
          <span className="eyebrow" style={{ justifyContent:'center', color:'rgba(255,255,255,0.5)', marginBottom:'20px', display:'flex' }}>
            Admissions Open — NEET UG 2027
          </span>
          <h2>Start Your Journey<br />Towards MBBS Today</h2>
          <p>SKD Xpress Online Classes — choose your plan and begin with confidence.</p>
          <div className="cta-btns">
            <button onClick={() => openModal()} className="btn btn-yellow" style={{ fontSize:'16px', padding:'14px 32px' }}>
              Enroll Now →
            </button>
            <a href="tel:9129888361" className="btn btn-outline" style={{ fontSize:'16px', padding:'14px 32px', borderColor:'rgba(255,255,255,0.3)', color:'#fff' }}>
              📞 9129888361/2
            </a>
          </div>
        </div>
      </div>

      {/* ═══════════ FOOTER ═══════════ */}
      <footer className="site-footer">
        <div className="wrap">
          SKD Institute · CALL: 9129888361/2 · NEET UG 2027
        </div>
      </footer>
    </>
  );
}

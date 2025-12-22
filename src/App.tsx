import React, { useState, FormEvent } from "react";

type View = "home" | "courses" | "signin" | "teacher" | "student";
type Role = "teacher" | "student" | null;

const TOTAL_PAGES = 5;

const App: React.FC = () => {
  const [view, setView] = useState<View>("home");
  const [signedIn, setSignedIn] = useState(false);
  const [role, setRole] = useState<Role>(null);
  const [intendedRole, setIntendedRole] = useState<Role>(null);

  // état partagé de la leçon (ce que le teacher contrôle)
  const [currentPage, setCurrentPage] = useState(1);
  const [locked, setLocked] = useState(true);
  const [paused, setPaused] = useState(true);

  // Quand on clique sur "I'm a teacher / I'm a student" sur la home
  const handleRoleClick = (selected: Exclude<Role, null>) => {
    setIntendedRole(selected);
    if (!signedIn) {
      setView("signin");
    } else {
      setRole(selected);
      setView(selected === "teacher" ? "teacher" : "student");
    }
  };

  const handleSignedIn = (finalRole: Exclude<Role, null>) => {
    setSignedIn(true);
    setRole(finalRole);
    setView(finalRole === "teacher" ? "teacher" : "student");
  };

  const signOut = () => {
    setSignedIn(false);
    setRole(null);
    setIntendedRole(null);
    setView("home");
  };

  const goHome = () => setView("home");

  // ───────────────── HEADER ─────────────────
  const Header = () => (
    <header
      style={{
        padding: "1rem 3rem",
        borderBottom: "1px solid #1f2937",
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
      }}
    >
      <div
        style={{ display: "flex", alignItems: "center", gap: "0.6rem", cursor: "pointer" }}
        onClick={goHome}
      >
        <div
          style={{
            width: "32px",
            height: "32px",
            borderRadius: "999px",
            background: "linear-gradient(135deg, #22c55e, #4f46e5)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            fontWeight: 700,
            fontSize: "1rem",
          }}
        >
          T
        </div>
        <span style={{ fontWeight: 700, fontSize: "1.2rem" }}>TandemTeach</span>
      </div>

      <nav
        style={{
          display: "flex",
          gap: "1.5rem",
          fontSize: "0.95rem",
          color: "#e5e7eb",
          alignItems: "center",
        }}
      >
        <span style={{ cursor: "pointer" }} onClick={() => setView("courses")}>
          Courses
        </span>
        <span style={{ cursor: "pointer" }} onClick={goHome}>
          How it works
        </span>
        <span style={{ cursor: "pointer" }} onClick={() => setView("signin")}>
          Sign in / Register
        </span>

        {signedIn && role && (
          <>
            <span style={{ fontSize: "0.85rem", color: "#9ca3af" }}>
              Signed in as <strong>{role}</strong>
            </span>
            <button
              onClick={signOut}
              style={{
                borderRadius: "999px",
                padding: "0.3rem 0.9rem",
                border: "1px solid #4b5563",
                backgroundColor: "transparent",
                color: "#e5e7eb",
                cursor: "pointer",
                fontSize: "0.8rem",
              }}
            >
              Sign out
            </button>
          </>
        )}
      </nav>
    </header>
  );

  // ───────────────── HOME ─────────────────
  const HomeView = () => (
    <>
      <main
        style={{
          flex: 1,
          padding: "3rem",
          maxWidth: "1120px",
          width: "100%",
          margin: "0 auto",
          display: "flex",
          gap: "2rem",
          flexWrap: "wrap",
          alignItems: "stretch",
        }}
      >
        {/* Bloc texte à gauche */}
        <section style={{ flex: 2, minWidth: "260px" }}>
          <h1
            style={{
              fontSize: "2.5rem",
              fontWeight: 700,
              marginBottom: "1rem",
            }}
          >
            Keep your class on the same page,
            <br />
            even when learning online.
          </h1>

          <p
            style={{
              fontSize: "1rem",
              lineHeight: 1.7,
              color: "#e5e7eb",
              marginBottom: "1.5rem",
            }}
          >
            TandemTeach lets a teacher lead a certification course while
            students follow the same screen in real time. The instructor can
            move through lesson pages, pause the session and give short
            activities so everyone stays engaged.
          </p>

          {/* Boutons Teacher / Student */}
          <div style={{ display: "flex", flexWrap: "wrap", gap: "1rem" }}>
            <button
              style={{
                border: "none",
                borderRadius: "999px",
                padding: "0.9rem 1.6rem",
                fontWeight: 600,
                cursor: "pointer",
                backgroundColor: "#22c55e",
                color: "#022c22",
              }}
              onClick={() => handleRoleClick("teacher")}
            >
              I&apos;m a teacher
            </button>

            <button
              style={{
                border: "none",
                borderRadius: "999px",
                padding: "0.9rem 1.6rem",
                fontWeight: 600,
                cursor: "pointer",
                backgroundColor: "#22c55e",
                color: "#022c22",
              }}
              onClick={() => handleRoleClick("student")}
            >
              I&apos;m a student
            </button>
          </div>

          <p
            style={{
              fontSize: "0.85rem",
              color: "#9ca3af",
              marginTop: "0.75rem",
            }}
          >
            Built for first aid, EMS and human services training, and flexible
            enough for many other classroom courses.
          </p>

          {/* petites "images" / cartes illustratives */}
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(160px, 1fr))",
              gap: "1rem",
              marginTop: "1.75rem",
            }}
          >
            <div
              style={{
                backgroundColor: "#0f172a",
                borderRadius: "0.9rem",
                padding: "0.9rem 1rem",
                display: "flex",
                gap: "0.75rem",
                alignItems: "center",
              }}
            >
              <div
                style={{
                  width: "40px",
                  height: "40px",
                  borderRadius: "0.75rem",
                  backgroundColor: "#1e293b",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontSize: "1.4rem",
                }}
              >
                📘
              </div>
              <div style={{ fontSize: "0.85rem" }}>
                <div style={{ fontWeight: 600 }}>Guided pages</div>
                <div style={{ color: "#9ca3af" }}>Each lesson is broken into simple steps.</div>
              </div>
            </div>

            <div
              style={{
                backgroundColor: "#0f172a",
                borderRadius: "0.9rem",
                padding: "0.9rem 1rem",
                display: "flex",
                gap: "0.75rem",
                alignItems: "center",
              }}
            >
              <div
                style={{
                  width: "40px",
                  height: "40px",
                  borderRadius: "0.75rem",
                  backgroundColor: "#1e293b",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontSize: "1.4rem",
                }}
              >
                🎓
              </div>
              <div style={{ fontSize: "0.85rem" }}>
                <div style={{ fontWeight: 600 }}>Certification ready</div>
                <div style={{ color: "#9ca3af" }}>Designed to support official courses.</div>
              </div>
            </div>

            <div
              style={{
                backgroundColor: "#0f172a",
                borderRadius: "0.9rem",
                padding: "0.9rem 1rem",
                display: "flex",
                gap: "0.75rem",
                alignItems: "center",
              }}
            >
              <div
                style={{
                  width: "40px",
                  height: "40px",
                  borderRadius: "0.75rem",
                  backgroundColor: "#1e293b",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontSize: "1.4rem",
                }}
              >
                📝
              </div>
              <div style={{ fontSize: "0.85rem" }}>
                <div style={{ fontWeight: 600 }}>Class notes</div>
                <div style={{ color: "#9ca3af" }}>Encourages questions and discussion.</div>
              </div>
            </div>
          </div>
        </section>

        {/* Carte d'exemple à droite */}
        <aside
          style={{
            flex: 1,
            minWidth: "260px",
            backgroundColor: "#0f172a",
            borderRadius: "1rem",
            padding: "1.5rem",
            boxSizing: "border-box",
          }}
        >
          <h2
            style={{
              fontSize: "1.1rem",
              fontWeight: 600,
              marginBottom: "0.5rem",
            }}
          >
            Sample course: First Aid Essentials
          </h2>
          <p
            style={{
              fontSize: "0.95rem",
              color: "#e5e7eb",
              marginBottom: "0.75rem",
            }}
          >
            A short synchronized lesson with five pages. Scene safety, calling
            for help, ABC checks, simple interventions and a quick review.
          </p>

          <ul
            style={{
              listStyle: "none",
              padding: 0,
              margin: 0,
              fontSize: "0.9rem",
              color: "#cbd5f5",
              marginBottom: "0.75rem",
            }}
          >
            <li>• Teacher controls what students see</li>
            <li>• Pause moments to ask questions</li>
            <li>• Small activities between pages</li>
          </ul>

          <div
            style={{
              display: "flex",
              gap: "0.5rem",
              flexWrap: "wrap",
              marginTop: "0.75rem",
            }}
          >
            <span
              style={{
                fontSize: "0.8rem",
                backgroundColor: "#1e293b",
                borderRadius: "999px",
                padding: "0.3rem 0.8rem",
              }}
            >
              Interactive
            </span>
            <span
              style={{
                fontSize: "0.8rem",
                backgroundColor: "#1e293b",
                borderRadius: "999px",
                padding: "0.3rem 0.8rem",
              }}
            >
              Real-time
            </span>
            <span
              style={{
                fontSize: "0.8rem",
                backgroundColor: "#1e293b",
                borderRadius: "999px",
                padding: "0.3rem 0.8rem",
              }}
            >
              Classroom or remote
            </span>
          </div>
        </aside>
      </main>

      {/* ABOUT US */}
      <section
        style={{
          padding: "2rem 3rem 2.5rem",
          borderTop: "1px solid #1f2937",
          maxWidth: "1120px",
          width: "100%",
          margin: "0 auto",
        }}
      >
        <h2 style={{ fontSize: "1.4rem", marginBottom: "0.75rem" }}>About us</h2>
        <p
          style={{
            fontSize: "0.95rem",
            color: "#e5e7eb",
            lineHeight: 1.7,
            maxWidth: "900px",
          }}
        >
          TandemTeach was created by trainers with years of experience in first
          aid and emergency medical services. Our goal is to make guided and
          interactive learning easier to deliver, especially when students are
          not all in the same room. We combine clear content with simple
          controls so teachers can focus on people instead of technology.
        </p>
      </section>
    </>
  );

  // ───────────────── COURSES ─────────────────
  const courses = [
    {
      title: "First Aid Essentials",
      level: "Beginner",
      duration: "2–3 hours",
      description:
        "Core skills for everyday emergencies. Scene safety, calling for help, ABC checks and basic interventions.",
    },
    {
      title: "Advanced First Responder",
      level: "Intermediate",
      duration: "1 day",
      description:
        "Scenario-based training for responders who support EMS teams in the field or at events.",
    },
    {
      title: "Human Services and Crisis Support",
      level: "Intermediate",
      duration: "Half day",
      description:
        "Communication, de-escalation and support skills for people working with vulnerable populations.",
    },
  ];

  const CoursesView = () => (
    <main
      style={{
        flex: 1,
        padding: "3rem",
        maxWidth: "1120px",
        width: "100%",
        margin: "0 auto",
      }}
    >
      <h1 style={{ fontSize: "2rem", marginBottom: "1rem" }}>Courses</h1>
      <p style={{ color: "#e5e7eb", marginBottom: "1.5rem" }}>
        Explore the training programs supported by TandemTeach. Each course can
        be delivered in a synchronized classroom with live guidance from a
        certified instructor.
      </p>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))",
          gap: "1.5rem",
        }}
      >
        {courses.map((course) => (
          <div
            key={course.title}
            style={{
              backgroundColor: "#0f172a",
              borderRadius: "1rem",
              padding: "1.5rem",
              boxSizing: "border-box",
            }}
          >
            <h2 style={{ fontSize: "1.1rem", marginBottom: "0.5rem" }}>
              {course.title}
            </h2>
            <p
              style={{
                fontSize: "0.9rem",
                color: "#e5e7eb",
                marginBottom: "0.75rem",
              }}
            >
              {course.description}
            </p>
            <p
              style={{
                fontSize: "0.85rem",
                color: "#9ca3af",
              }}
            >
              Level: <strong>{course.level}</strong> · Duration: {course.duration}
            </p>
          </div>
        ))}
      </div>
    </main>
  );

  // ───────────────── SIGN IN / REGISTER ─────────────────
  const SignInView = () => {
    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [confirmPassword, setConfirmPassword] = useState("");
    const [selectedRole, setSelectedRole] = useState<Exclude<Role, null>>(
      (intendedRole ?? "teacher") as Exclude<Role, null>
    );
    const [mode, setMode] = useState<"signin" | "register">("register");
    const [error, setError] = useState<string | null>(null);

    const handleSubmit = (e: FormEvent) => {
      e.preventDefault();
      setError(null);

      let finalRole: Exclude<Role, null> = selectedRole;

      if (mode === "register") {
        if (password !== confirmPassword) {
          setError("Passwords do not match.");
          return;
        }
        // Ici on pourrait envoyer vers un backend plus tard.
      }

      if (mode === "signin") {
        // comptes de démo (non visibles dans l'UI)
        if (email === "teacher@demo.com" && password === "demo123") {
          finalRole = "teacher";
        } else if (email === "student@demo.com" && password === "demo123") {
          finalRole = "student";
        }
      }

      handleSignedIn(finalRole);
    };

    return (
      <main
        style={{
          flex: 1,
          padding: "3rem",
          display: "flex",
          justifyContent: "center",
          alignItems: "flex-start",
        }}
      >
        <div
          style={{
            maxWidth: "480px",
            width: "100%",
          }}
        >
          <h1 style={{ fontSize: "2rem", marginBottom: "0.5rem" }}>
            {mode === "register" ? "Create your account" : "Sign in"}
          </h1>
          <p
            style={{
              color: "#e5e7eb",
              marginBottom: "1rem",
              fontSize: "0.95rem",
            }}
          >
            Choose if you are new or already have an account, then enter your
            details to join as a teacher or a student.
          </p>

          <div
            style={{
              display: "flex",
              gap: "0.75rem",
              marginBottom: "1rem",
            }}
          >
            <button
              type="button"
              onClick={() => setMode("register")}
              style={{
                flex: 1,
                borderRadius: "999px",
                padding: "0.5rem 0.8rem",
                border:
                  mode === "register"
                    ? "2px solid #22c55e"
                    : "1px solid #4b5563",
                backgroundColor:
                  mode === "register" ? "#022c22" : "transparent",
                color: "#e5e7eb",
                cursor: "pointer",
                fontSize: "0.9rem",
              }}
            >
              I am new
            </button>
            <button
              type="button"
              onClick={() => setMode("signin")}
              style={{
                flex: 1,
                borderRadius: "999px",
                padding: "0.5rem 0.8rem",
                border:
                  mode === "signin"
                    ? "2px solid #22c55e"
                    : "1px solid #4b5563",
                backgroundColor:
                  mode === "signin" ? "#022c22" : "transparent",
                color: "#e5e7eb",
                cursor: "pointer",
                fontSize: "0.9rem",
              }}
            >
              I already have an account
            </button>
          </div>

          <form
            onSubmit={handleSubmit}
            style={{
              backgroundColor: "#0f172a",
              borderRadius: "1rem",
              padding: "1.5rem",
              display: "flex",
              flexDirection: "column",
              gap: "1rem",
            }}
          >
            {mode === "register" && (
              <div>
                <label
                  style={{
                    fontSize: "0.9rem",
                    display: "block",
                    marginBottom: "0.25rem",
                  }}
                >
                  Full name
                </label>
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  style={{
                    width: "100%",
                    padding: "0.6rem 0.75rem",
                    borderRadius: "0.5rem",
                    border: "1px solid #4b5563",
                    backgroundColor: "#020617",
                    color: "#f9fafb",
                  }}
                />
              </div>
            )}

            <div>
              <label
                style={{
                  fontSize: "0.9rem",
                  display: "block",
                  marginBottom: "0.25rem",
                }}
              >
                Email
              </label>
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                style={{
                  width: "100%",
                  padding: "0.6rem 0.75rem",
                  borderRadius: "0.5rem",
                  border: "1px solid #4b5563",
                  backgroundColor: "#020617",
                  color: "#f9fafb",
                }}
              />
            </div>

            <div>
              <label
                style={{
                  fontSize: "0.9rem",
                  display: "block",
                  marginBottom: "0.25rem",
                }}
              >
                Password
              </label>
              <input
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                style={{
                  width: "100%",
                  padding: "0.6rem 0.75rem",
                  borderRadius: "0.5rem",
                  border: "1px solid #4b5563",
                  backgroundColor: "#020617",
                  color: "#f9fafb",
                }}
              />
            </div>

            {mode === "register" && (
              <div>
                <label
                  style={{
                    fontSize: "0.9rem",
                    display: "block",
                    marginBottom: "0.25rem",
                  }}
                >
                  Confirm password
                </label>
                <input
                  type="password"
                  required
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  style={{
                    width: "100%",
                    padding: "0.6rem 0.75rem",
                    borderRadius: "0.5rem",
                    border: "1px solid #4b5563",
                    backgroundColor: "#020617",
                    color: "#f9fafb",
                  }}
                />
              </div>
            )}

            <div>
              <label
                style={{
                  fontSize: "0.9rem",
                  display: "block",
                  marginBottom: "0.25rem",
                }}
              >
                I want to join as
              </label>
              <div style={{ display: "flex", gap: "0.75rem", flexWrap: "wrap" }}>
                <button
                  type="button"
                  onClick={() => setSelectedRole("teacher")}
                  style={{
                    borderRadius: "999px",
                    padding: "0.5rem 1.2rem",
                    border:
                      selectedRole === "teacher"
                        ? "2px solid #22c55e"
                        : "1px solid #4b5563",
                    backgroundColor:
                      selectedRole === "teacher" ? "#022c22" : "transparent",
                    color: "#e5e7eb",
                    cursor: "pointer",
                    fontSize: "0.9rem",
                  }}
                >
                  Teacher
                </button>
                <button
                  type="button"
                  onClick={() => setSelectedRole("student")}
                  style={{
                    borderRadius: "999px",
                    padding: "0.5rem 1.2rem",
                    border:
                      selectedRole === "student"
                        ? "2px solid #22c55e"
                        : "1px solid #4b5563",
                    backgroundColor:
                      selectedRole === "student" ? "#022c22" : "transparent",
                    color: "#e5e7eb",
                    cursor: "pointer",
                    fontSize: "0.9rem",
                  }}
                >
                  Student
                </button>
              </div>
            </div>

            {error && (
              <p
                style={{
                  fontSize: "0.85rem",
                  color: "#fecaca",
                }}
              >
                {error}
              </p>
            )}

            <button
              type="submit"
              style={{
                marginTop: "0.5rem",
                border: "none",
                borderRadius: "999px",
                padding: "0.8rem 1.4rem",
                fontWeight: 600,
                cursor: "pointer",
                backgroundColor: "#22c55e",
                color: "#022c22",
              }}
            >
              Continue
            </button>
          </form>
        </div>
      </main>
    );
  };

  // ───────────────── TEACHER VIEW ─────────────────
  const TeacherView = () => {
    const goPrev = () =>
      setCurrentPage((p) => (p > 1 ? p - 1 : 1));
    const goNext = () =>
      setCurrentPage((p) => (p < TOTAL_PAGES ? p + 1 : TOTAL_PAGES));

    return (
      <main
        style={{
          flex: 1,
          padding: "3rem",
          maxWidth: "1120px",
          width: "100%",
          margin: "0 auto",
        }}
      >
        <h1 style={{ fontSize: "2rem", marginBottom: "1rem" }}>
          Teacher dashboard
        </h1>
        <p style={{ color: "#e5e7eb", marginBottom: "1.5rem" }}>
          You are signed in as a teacher. Use this view to control the lesson.
          When you change the page, lock or pause state, students will see the
          same information in their view.
        </p>

        <div
          style={{
            backgroundColor: "#0f172a",
            borderRadius: "1rem",
            padding: "1.5rem",
            marginBottom: "1rem",
          }}
        >
          <p>
            Current page: {currentPage} / {TOTAL_PAGES}
          </p>
          <p>Mode: Instructor control</p>
          <p>Locked: {locked ? "Yes" : "No"}</p>
          <p>Paused: {paused ? "Yes" : "No"}</p>
        </div>

        <div style={{ display: "flex", gap: "1rem", flexWrap: "wrap" }}>
          <button
            style={{
              border: "none",
              borderRadius: "0.75rem",
              padding: "0.7rem 1.2rem",
              cursor: "pointer",
              backgroundColor: "#1e293b",
              color: "#f9fafb",
            }}
            onClick={goPrev}
          >
            ◀ Previous page
          </button>
          <button
            style={{
              border: "none",
              borderRadius: "0.75rem",
              padding: "0.7rem 1.2rem",
              cursor: "pointer",
              backgroundColor: "#1e293b",
              color: "#f9fafb",
            }}
            onClick={goNext}
          >
            Next page ▶
          </button>
          <button
            style={{
              border: "none",
              borderRadius: "0.75rem",
              padding: "0.7rem 1.2rem",
              cursor: "pointer",
              backgroundColor: "#22c55e",
              color: "#022c22",
            }}
            onClick={() => setLocked((v) => !v)}
          >
            {locked ? "Unlock for exercise" : "Lock screens"}
          </button>
          <button
            style={{
              border: "none",
              borderRadius: "0.75rem",
              padding: "0.7rem 1.2rem",
              cursor: "pointer",
              backgroundColor: paused ? "#f97316" : "#22c55e",
              color: "#111827",
            }}
            onClick={() => setPaused((v) => !v)}
          >
            {paused ? "Resume session" : "Pause and regroup"}
          </button>
        </div>
      </main>
    );
  };

  // ───────────────── STUDENT VIEW ─────────────────
  const StudentView = () => (
    <main
      style={{
        flex: 1,
        padding: "3rem",
        maxWidth: "1120px",
        width: "100%",
        margin: "0 auto",
      }}
    >
      <h1 style={{ fontSize: "2rem", marginBottom: "1rem" }}>Student view</h1>
      <p style={{ color: "#e5e7eb", marginBottom: "1.5rem" }}>
        You are signed in as a student. This screen shows you the state of the
        synchronized lesson that your teacher controls.
      </p>

      <div
        style={{
          backgroundColor: "#0f172a",
          borderRadius: "1rem",
          padding: "1.5rem",
          marginBottom: "1rem",
        }}
      >
        <p>Current page: {currentPage}</p>
        <p>Mode: Follow instructor</p>
        <p>Screen locked: {locked ? "Yes" : "No"}</p>
      </div>

      {paused && (
        <div
          style={{
            backgroundColor: "#7c2d12",
            borderRadius: "1rem",
            padding: "1rem 1.5rem",
            marginBottom: "1rem",
          }}
        >
          The instructor has paused the class. Please wait for the next
          instruction.
        </div>
      )}

      <div
        style={{
          backgroundColor: "#0f172a",
          borderRadius: "1rem",
          padding: "1.5rem",
        }}
      >
        <p style={{ marginBottom: "0.5rem" }}>
          <strong>Lesson content area (sample)</strong>
        </p>
        <p style={{ color: "#e5e7eb" }}>
          This is where you would read the current step, watch a short demo or
          follow written instructions from your instructor. The content changes
          when the teacher moves to a different page.
        </p>
      </div>
    </main>
  );

  // ───────────────── FOOTER ─────────────────
  const Footer = () => (
    <footer
      style={{
        borderTop: "1px solid #1f2937",
        padding: "1rem 3rem",
        fontSize: "0.85rem",
        color: "#9ca3af",
        display: "flex",
        justifyContent: "space-between",
        flexWrap: "wrap",
        gap: "0.75rem",
      }}
    >
      <span>© {new Date().getFullYear()} TandemTeach. All rights reserved.</span>
      <div
        style={{
          display: "flex",
          gap: "1rem",
          flexWrap: "wrap",
        }}
      >
        <span style={{ cursor: "pointer" }} onClick={goHome}>
          About us
        </span>
        <span style={{ cursor: "pointer" }}>Help center</span>
        <span style={{ cursor: "pointer" }}>Privacy</span>
        <span style={{ cursor: "pointer" }}>Terms</span>
      </div>
    </footer>
  );

  // ───────────────── RENDER PRINCIPAL ─────────────────
  return (
  <div
    style={{
      minHeight: "100vh",
      backgroundColor: "#020617",
      color: "#f9fafb",
      display: "flex",
      flexDirection: "column",
      width: "100vw",       // full viewport width
      maxWidth: "100vw",
      overflowX: "hidden",
    }}
  >
      <Header />

      {view === "home" && <HomeView />}
      {view === "courses" && <CoursesView />}
      {view === "signin" && <SignInView />}
      {view === "teacher" && <TeacherView />}
      {view === "student" && <StudentView />}

      <Footer />
    </div>
  );
};

export default App;

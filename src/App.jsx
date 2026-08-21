import { useState } from "react";
import "./App.css";

function App() {
  const [page, setPage] = useState("home");

  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    age: "",
    gender: "",
  });

  const [profile, setProfile] = useState({
    bio: "",
    location: "",
    interests: "",
    lookingFor: "",
    photo: "",
  });

  const handleChange = (event) => {
    setForm({
      ...form,
      [event.target.name]: event.target.value,
    });
  };

  const handleProfileChange = (event) => {
    setProfile({
      ...profile,
      [event.target.name]: event.target.value,
    });
  };

  const createAccount = (event) => {
    event.preventDefault();

    if (
      !form.name ||
      !form.email ||
      !form.password ||
      !form.age ||
      !form.gender
    ) {
      alert("Please fill in all the account fields ❤️");
      return;
    }

    setPage("profile");
  };

  const saveProfile = (event) => {
    event.preventDefault();

    if (!profile.bio || !profile.location || !profile.lookingFor) {
      alert("Please complete your profile ❤️");
      return;
    }

    setPage("discover");
  };

  /* ---------------- SIGN UP ---------------- */

  if (page === "signup") {
    return (
      <div className="app">
        <div className="auth-card">
          <div className="logo">💗</div>

          <h1>Create your account</h1>

          <p className="subtitle">
            Join Pookie Dating and start meeting new people.
          </p>

          <form onSubmit={createAccount}>
            <input
              name="name"
              type="text"
              placeholder="Your name"
              value={form.name}
              onChange={handleChange}
            />

            <input
              name="email"
              type="email"
              placeholder="Email address"
              value={form.email}
              onChange={handleChange}
            />

            <input
              name="password"
              type="password"
              placeholder="Create a password"
              value={form.password}
              onChange={handleChange}
            />

            <input
              name="age"
              type="number"
              placeholder="Age"
              min="18"
              value={form.age}
              onChange={handleChange}
            />

            <select
              name="gender"
              value={form.gender}
              onChange={handleChange}
            >
              <option value="">Select your gender</option>
              <option value="man">Man</option>
              <option value="woman">Woman</option>
              <option value="other">Other</option>
            </select>

            <button className="primary-btn" type="submit">
              Create Account ❤️
            </button>
          </form>

          <p className="switch-text">
            Already have an account?

            <button
              className="link-btn"
              onClick={() => setPage("login")}
            >
              Login
            </button>
          </p>

          <button
            className="back-btn"
            onClick={() => setPage("home")}
          >
            ← Back to home
          </button>
        </div>
      </div>
    );
  }

  /* ---------------- LOGIN ---------------- */

  if (page === "login") {
    return (
      <div className="app">
        <div className="auth-card">
          <div className="logo">❤️</div>

          <h1>Welcome back</h1>

          <p className="subtitle">
            Login and continue your journey.
          </p>

          <input
            type="email"
            placeholder="Email address"
          />

          <input
            type="password"
            placeholder="Password"
          />

          <button
            className="primary-btn"
            onClick={() =>
              alert("Real login will be connected later ❤️")
            }
          >
            Login
          </button>

          <p className="switch-text">
            Don't have an account?

            <button
              className="link-btn"
              onClick={() => setPage("signup")}
            >
              Create one
            </button>
          </p>

          <button
            className="back-btn"
            onClick={() => setPage("home")}
          >
            ← Back to home
          </button>
        </div>
      </div>
    );
  }

  /* ---------------- PROFILE SETUP ---------------- */

  if (page === "profile") {
    return (
      <div className="app">
        <div className="auth-card profile-card">

          <div className="logo">✨</div>

          <h1>Build your profile</h1>

          <p className="subtitle">
            Tell people a little about yourself.
          </p>

          <form onSubmit={saveProfile}>

            <input
              name="photo"
              type="text"
              placeholder="Profile photo URL"
              value={profile.photo}
              onChange={handleProfileChange}
            />

            <input
              name="location"
              type="text"
              placeholder="📍 Your location"
              value={profile.location}
              onChange={handleProfileChange}
            />

            <textarea
              name="bio"
              placeholder="Tell people about yourself..."
              value={profile.bio}
              onChange={handleProfileChange}
              rows="4"
            />

            <input
              name="interests"
              type="text"
              placeholder="❤️ Interests e.g. Music, Travel, Football"
              value={profile.interests}
              onChange={handleProfileChange}
            />

            <select
              name="lookingFor"
              value={profile.lookingFor}
              onChange={handleProfileChange}
            >
              <option value="">
                Who are you looking for?
              </option>

              <option value="men">
                Men
              </option>

              <option value="women">
                Women
              </option>

              <option value="everyone">
                Everyone
              </option>
            </select>

            <button
              className="primary-btn"
              type="submit"
            >
              Save Profile ❤️
            </button>

          </form>
        </div>
      </div>
    );
  }

  /* ---------------- DISCOVER ---------------- */

  if (page === "discover") {
    return (
      <div className="app">

        <nav className="navbar">

          <div className="brand">
            <span>❤️</span> Pookie
          </div>

          <button
            className="nav-login"
            onClick={() => setPage("home")}
          >
            Home
          </button>

        </nav>

        <main className="discover">

          <div className="discover-header">

            <div>
              <p className="small-label">
                DISCOVER
              </p>

              <h1>
                Find your
                <span> perfect match.</span>
              </h1>

              <p>
                Here are some people you might connect with.
              </p>
            </div>

          </div>

          <div className="dating-card">

            <div className="dating-photo">
              ❤️
            </div>

            <div className="dating-info">

              <h2>
                Someone special, 21
              </h2>

              <p>
                📍 Lilongwe
              </p>

              <p className="dating-bio">
                Love music, travelling, good conversations
                and making memories.
              </p>

              <div className="interest-tags">
                <span>🎵 Music</span>
                <span>✈️ Travel</span>
                <span>📸 Photography</span>
              </div>

            </div>

            <div className="swipe-buttons">

              <button
                className="pass-btn"
                onClick={() =>
                  alert("Maybe next one! 👀")
                }
              >
                ✕
              </button>

              <button
                className="like-btn"
                onClick={() =>
                  alert("You liked this profile ❤️")
                }
              >
                ❤️
              </button>

            </div>

          </div>

        </main>

      </div>
    );
  }

  /* ---------------- HOME ---------------- */

  return (
    <div className="app">

      <nav className="navbar">

        <div className="brand">
          <span>❤️</span> Pookie
        </div>

        <button
          className="nav-login"
          onClick={() => setPage("login")}
        >
          Login
        </button>

      </nav>

      <main className="hero">

        <div className="hero-content">

          <div className="badge">
            ❤️ Made for meaningful connections
          </div>

          <h1>
            Find someone who
            <span> feels like home.</span>
          </h1>

          <p>
            Meet new people, discover real connections,
            chat, match, and build something meaningful.
          </p>

          <div className="hero-buttons">

            <button
              className="primary-btn hero-btn"
              onClick={() => setPage("signup")}
            >
              Get Started ❤️
            </button>

            <button
              className="secondary-btn"
              onClick={() => setPage("login")}
            >
              I already have an account
            </button>

          </div>

          <div className="trust">

            <span>🔒 Safe & private</span>

            <span>💬 Real conversations</span>

            <span>❤️ Meaningful matches</span>

          </div>

        </div>

        <div className="phone-card">

          <div className="profile-photo">
            💕
          </div>

          <div className="profile-info">

            <h2>
              Someone special
            </h2>

            <p>
              ✨ Looking for a real connection
            </p>

          </div>

          <div className="match-buttons">

            <button>✕</button>

            <button>❤️</button>

          </div>

        </div>

      </main>

      <section className="features">

        <div className="feature">

          <div>💞</div>

          <h3>
            Find Your Match
          </h3>

          <p>
            Discover people who share your interests.
          </p>

        </div>

        <div className="feature">

          <div>💬</div>

          <h3>
            Start Talking
          </h3>

          <p>
            Turn a match into a real conversation.
          </p>

        </div>

        <div className="feature">

          <div>✨</div>

          <h3>
            Make Connections
          </h3>

          <p>
            Build meaningful relationships naturally.
          </p>

        </div>

      </section>

    </div>
  );
}

export default App; 

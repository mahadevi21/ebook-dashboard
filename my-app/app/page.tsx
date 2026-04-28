import "./home.css";

export default function Home() {
  return (
    <div className="home-container">
      <div className="card">
        <h1>Welcome to My App</h1>
        <p>Secure Login System using Next.js + Firebase</p>

        <div className="button-group">
          <a href="/signup">
            <button className="btn signup">Signup</button>
          </a>

          <a href="/login">
            <button className="btn login">Login</button>
          </a>
        </div>
      </div>
    </div>
  );
}
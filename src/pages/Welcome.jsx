export default function Welcome({ setPage }) {
  return (
    <div className="screen welcome-screen">
      <div className="welcome-content">
        <h2>Welcome to PopX</h2>
        <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit.</p>

        <button
          className="primary"
          onClick={() => setPage(3)}
        >
          Create Account
        </button>

        <button
          className="secondary"
          onClick={() => setPage(2)}
        >
          Already Registered? Login
        </button>
      </div>
    </div>
  );
}

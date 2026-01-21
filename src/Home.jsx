import { Link } from "react-router-dom";

const Home = () => {
  
  return (
    
    <div style={{ textAlign: "center", marginTop: "80px" }}>
      <h1>Simple Blog App</h1><br></br>
      <p>Read, Write and Manage Blog Posts</p>

      <div style={{ marginTop: "30px" }}>
        <Link to="/login">
          <button>Login</button>
        </Link>{" "}
        <Link to="/register">
          <button>Register</button>
        </Link>{" "}
        {/* <Link to="/posts">
          <button>View Blogs</button>
        </Link> */}
      </div>
    </div>
  );
};

export default Home;

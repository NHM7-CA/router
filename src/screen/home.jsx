import profileImage from "../assets/hero.png";
function Home() {
  return (
    <div className="page">
      <h1>Hello, I am a student at Sage</h1>

      <img
        src={profileImage}
        alt="Profile"
        className="profile-image"
      />

      <p>
        Welcome to my portfolio website built using React and React Router.
      </p>

      <p>
        Use the navigation links above to learn more about me, my projects,
        and how to contact me.
      </p>
    </div>
  );
}

export default Home;
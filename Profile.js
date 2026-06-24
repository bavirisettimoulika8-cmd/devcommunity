import { useState, useEffect } from "react";

function Profile() {
  const [image, setImage] = useState(null);
  const [user, setUser] = useState(null);

  useEffect(() => {
    const loggedUser = JSON.parse(localStorage.getItem("user"));

    if (loggedUser) {
      setUser(loggedUser);
    }
  }, []);

  const handleImageChange = (e) => {
    const file = e.target.files[0];

    if (file) {
      setImage(URL.createObjectURL(file));
    }
  };

  return (
    <div style={styles.container}>
      <h1 style={styles.title}>👤 Developer Profile</h1>

      {/* Profile Image */}
      <div style={styles.imageBox}>
        <img
          src={image || "https://via.placeholder.com/150"}
          alt="profile"
          style={styles.image}
        />
      </div>

      <input
        type="file"
        accept="image/*"
        onChange={handleImageChange}
      />

      <hr />

      <div>
        <h2>Basic Info</h2>

        <p>
          <b>Name:</b> {user?.name || "No Name"}
        </p>

        <p>
          <b>Email:</b> {user?.email || "No Email"}
        </p>

        <p>
          <b>Role:</b> Developer
        </p>
      </div>

      <hr />

      <div>
        <h2>Skills</h2>
        <ul>
          <li>HTML</li>
          <li>CSS</li>
          <li>JavaScript</li>
          <li>React JS</li>
          <li>Node JS</li>
          <li>MongoDB</li>
        </ul>
      </div>

      <hr />

      <div>
        <h2>About</h2>
        <p>
          Welcome to Developer Community Platform 🚀
        </p>
      </div>
    </div>
  );
}

export default Profile;

const styles = {
  container: {
    padding: "20px",
    fontFamily: "Arial"
  },
  title: {
    color: "#333"
  },
  imageBox: {
    marginBottom: "10px"
  },
  image: {
    width: "150px",
    height: "150px",
    borderRadius: "50%",
    objectFit: "cover",
    border: "2px solid gray"
  }
};
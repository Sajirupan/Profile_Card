import { useState } from "react";


export function ProfileCard({ name, age, bio, image }) {
const [liked, setLiked] = useState(false);

const styles = {
card: {
width: "250px",
padding: "16px",
border: "1px solid #e5e7eb",
borderRadius: "12px",
textAlign: "center",
boxShadow: "0 4px 10px rgba(0,0,0,0.08)",
position: "relative",
backgroundColor: "#fff",
},
image: {
width: "100px",
height: "100px",
borderRadius: "50%",
objectFit: "cover",
marginBottom: "12px",
},
name: {
margin: "6px 0",
fontSize: "18px",
},
text: {
margin: "4px 0",
fontSize: "14px",
color: "#555",
},
bio: {
fontSize: "13px",
color: "#666",
marginBottom: "40px",
},
likeBtn: {
position: "absolute",
bottom: "12px",
right: "12px",
border: "none",
padding: "6px 12px",
borderRadius: "20px",
cursor: "pointer",
fontSize: "13px",
},
};


return (
<div style={styles.card}>
<img src={image} alt={name} style={styles.image} />


<h2 style={styles.name}>{name}</h2>
<p style={styles.text}>Age: {age}</p>
<p style={styles.bio}>{bio}</p>


<button
onClick={() => setLiked(!liked)}
style={{
...styles.likeBtn,
backgroundColor: liked ? "#ff4d6d" : "#e5e7eb",
color: liked ? "#fff" : "#111",
}}
>
{liked ? "❤️ Liked" : "🤍 Like"}
</button>
</div>
);
}


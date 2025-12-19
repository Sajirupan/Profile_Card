import { ProfileCard } from "./componets/profile_card";
import Alex from "./images/Saji.jpg"
import Maria from "./images/Saji.jpg"
import John from "./images/Saji.jpg"
import Sophia from "./images/Saji.jpg"
import Daniel from "./images/Saji.jpg"
import Emma from "./images/Saji.jpg"
import Chris from "./images/Saji.jpg"
import Lily from "./images/Saji.jpg"
import Ryan from "./images/Saji.jpg"
import Nina from "./images/Saji.jpg"
import Tom from "./images/Saji.jpg"
import Olivia from "./images/Saji.jpg"



export default function App() {
const profiles = [
{ name: "Alex", age: 25, bio: "Frontend Developer", image: Alex },
{ name: "Maria", age: 28, bio: "UI/UX Designer", image: Maria },
{ name: "John", age: 30, bio: "Backend Engineer", image: John },
{ name: "Sophia", age: 22, bio: "CS Student", image: Sophia },
{ name: "Daniel", age: 35, bio: "Tech Lead", image: Daniel },
{ name: "Emma", age: 27, bio: "Product Manager", image: Emma },
{ name: "Chris", age: 29, bio: "Mobile Developer", image: Chris },
{ name: "Lily", age: 24, bio: "Marketing Specialist", image: Lily },
{ name: "Ryan", age: 31, bio: "DevOps Engineer", image: Ryan },
{ name: "Nina", age: 26, bio: "QA Engineer", image: Nina },
{ name: "Tom", age: 34, bio: "Data Scientist", image: Tom },
{ name: "Olivia", age: 23, bio: "Intern Developer", image: Olivia },
];


return (
<div style={appStyles.container}>
{profiles.map((person, index) => (
<ProfileCard key={index} {...person} />
))}
</div>
);
}


const appStyles = {
container: {
display: "grid",
gridTemplateColumns: "repeat(4, 1fr)", // 3 rows x 4 cards = 12 cards
gap: "20px",
padding: "20px",
justifyItems: "center",
backgroundColor: "#f9fafb",
},
};
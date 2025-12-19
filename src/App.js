import "./css/main.css";
import Header from "./components/Header/Header";
import Navbar from "./components/Navbar/Navbar";
import Profile from "./components/Profile/Profile";
import Works from "./components/Works/Work";
import Music from "./components/Music/Music";
import Friends from "./components/Friends/Friends";
import Settings from "./components/LogOut/LogOut";
import { Route, Routes } from "react-router-dom";

const usersList = [
  {
    name: 'Ruslan',
    city: 'Санкт-Петербург',
    dataofbirth: '17.08.2001',
    BGphoto: "https://textur.gas-kvas.com/uploads/posts/2024-10/textur-gas-kvas-com-tbz6-p-tekstura-anime-fon-6.jpg",
    photo: 'https://sun9-29.userapi.com/impg/iYELjAew1VRcUBDaXKqJ0i5aF219unhSQnqs_Q/6p7Of6TAyqw.jpg?size=720x1280&quality=95&sign=24473c33dcf34d18b1b766a408f49974&type=album',
  },
  {
    name: '123',
    city: 'Санкт-Петербург',
    dataofbirth: '20.08.2001',
  },
]

function App(props) {
  return (
    <main className="app-wrapper">
      <Header />
      <Navbar />
      <div className="app-wrapper-content">
        <Routes>
          <Route path="/profile" element={<Profile userList={usersList} />} />
          <Route path="/MyWorks" element={<Works />} />
          <Route path="/music" element={<Music />} />
          <Route path="/friends" element={<Friends />} />
          <Route path="/settings" element={<Settings />} />
        </Routes>
      </div>
    </main>
  );
}

export default App;

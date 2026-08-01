
// import React from "react";
// import Navbar from "./components/navbar";
// import Registration from "./components/Registration";
// import Homepage from "./components/homepage/home";
// import Footer from "./components/footer";
// import Instruction from "./pages/Instruction/instruction";
// import Login from "./components/login";
// import { BrowserRouter, Routes, Route } from "react-router-dom";

// export default function Home() {
//     return (
//         <>
//             <Navbar />


//             {/* <Homepage /> */}
//             {/* <Registration /> */}
//             <BrowserRouter>
//                 <Routes>

//                     <Route
//                         path="/"
//                         element={<Login />}
//                     />

//                     <Route
//                         path="/login"
//                         element={<Login />}
//                     />

//                     <Route
//                         path="/Registration"
//                         element={<Registration />}
//                     />

//                 </Routes>
//             </BrowserRouter>
//             {/* <Instruction/> */}
//             <Footer />
//         </>
//     );
// }










import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";

import Navbar from "./components/navbar";
import Homepage from "./components/homepage/home";
import Login from "./components/login";
import Registration from "./components/Registration";
import Profile from "./components/profile";
import Footer from "./components/footer";
import InstructionPage from "./components/instruction";
import Quiz from "./components/testpage";
import ResultPage from "./components/ResultPage";
import Quizpage from "./components/quizpage";
import ResultHistory from "./components/ResultHistory";

function App() {
    return (
        <BrowserRouter>

            <Navbar />

            <Routes>

                <Route
                    path="/"
                    element={<Homepage />}
                />

                <Route
                    path="/home"
                    element={<Homepage />}
                />
                <Route path="/quiz" element={<Quizpage />} />
                <Route
                    path="/instructions"
                    element={<InstructionPage />}
                />
                <Route path="/testpage"
                    element={<Quiz />} />
                <Route
                    path="/result"
                    element={<ResultPage />}
                />
                <Route
                    path="/results-history"
                    element={<ResultHistory />}
                />

                <Route
                    path="/login"
                    element={<Login />}
                />

                <Route
                    path="/registration"
                    element={<Registration />}
                />

                <Route
                    path="/profile"
                    element={<Profile />}
                />

            </Routes>

            <Footer />
        </BrowserRouter>

    );
}

export default App;



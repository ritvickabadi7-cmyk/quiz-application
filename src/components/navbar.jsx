import "./Navbar.css";
import React, { useState, useEffect } from "react";
import {
  useNavigate,
  useLocation
} from "react-router-dom";

import Button from "@mui/material/Button";

import HomeIcon from "@mui/icons-material/Home";
import LeaderboardIcon from "@mui/icons-material/Leaderboard";
import PermIdentityIcon from "@mui/icons-material/PermIdentity";
import QuizIcon from "@mui/icons-material/Quiz";

const Navbar = () => {


  const navigate = useNavigate();
  const location = useLocation();


  // =====================================
  // NAVBAR ACTIVE STATES
  // =====================================

  const isHomeActive =
    location.pathname === "/" ||
    location.pathname === "/home";

  const isQuizActive =
    location.pathname === "/quiz";

  const isReshisactive =
    location.pathname === "/results-history";


  // =====================================
  // REGISTRATION PAGE CHECK
  // =====================================

  const isRegistrationPage =
    location.pathname === "/registration";


  // =====================================
  // STUDENT STATE
  // =====================================

  const [student, setStudent] = useState(() => {

    const savedStudent =
      localStorage.getItem("student");

    return savedStudent
      ? JSON.parse(savedStudent)
      : null;

  });


  // =====================================
  // UPDATE STUDENT AFTER LOGIN / LOGOUT
  // =====================================

  useEffect(() => {

    const updateStudent = () => {

      const savedStudent =
        localStorage.getItem("student");

      setStudent(
        savedStudent
          ? JSON.parse(savedStudent)
          : null
      );

    };


    window.addEventListener(
      "storage",
      updateStudent
    );

    window.addEventListener(
      "studentChanged",
      updateStudent
    );


    return () => {

      window.removeEventListener(
        "storage",
        updateStudent
      );

      window.removeEventListener(
        "studentChanged",
        updateStudent
      );

    };

  }, []);


  // =====================================
  // NAVIGATION FUNCTION
  // BLOCK NAVIGATION DURING REGISTRATION
  // =====================================

  const handleNavigation = (path) => {

    if (isRegistrationPage) {

      console.log(
        "Please complete registration first."
      );

      return;
    }

    navigate(path);

  };


  // =====================================
  // LOGIN / PROFILE BUTTON
  // =====================================

  const handleLoginClick = () => {

    // Block navigation during registration
    if (isRegistrationPage) {

      console.log(
        "Please complete registration first."
      );

      return;
    }


    // Logged-in user
    if (student) {

      navigate("/profile");

    }

    // Logged-out user
    else {

      navigate("/login");

    }

  };


  return (

    <nav className="navbar">


      {/* =====================================
            LOGO
        ===================================== */}

      <div className="apt">

        <p>
          AptitudeApplication
        </p>

      </div>


      {/* =====================================
            NAVIGATION
        ===================================== */}

      <div className="navright">


        {/* =====================================
                HOME BUTTON
            ===================================== */}

        <Button
          onClick={() =>
            handleNavigation("/home")
          }

          variant="contained"

          sx={{

            height: "35px",

            background:
              isHomeActive
                ? "white"
                : "linear-gradient(135deg, #1e293b, #0f172a)",

            color:
              isHomeActive
                ? "#1e293b"
                : "white",

            fontFamily:
              "Poppins",

            fontSize:
              "12px",

            boxShadow:
              "none",

            borderRadius:
              "20px",

            fontWeight:
              "bolder",

            "&:hover": {

              background:
                "white",

              color:
                "#1e293b",

              boxShadow:
                "none"

            }

          }}
        >

          <HomeIcon />

          Home

        </Button>


        {/* =====================================
                QUIZ BUTTON
            ===================================== */}

        <Button

          onClick={() =>
            handleNavigation("/quiz")
          }

          variant="contained"

          sx={{

            height: "35px",

            background:
              isQuizActive
                ? "white"
                : "linear-gradient(135deg, #1e293b, #0f172a)",

            color:
              isQuizActive
                ? "#1e293b"
                : "white",

            fontFamily:
              "Poppins",

            fontSize:
              "12px",

            boxShadow:
              "none",

            borderRadius:
              "20px",

            fontWeight:
              "bolder",

            "&:hover": {

              background:
                "white",

              color:
                "#1e293b",

              boxShadow:
                "none"

            }

          }}
        >

          <QuizIcon />

          Quizzes

        </Button>


        {/* =====================================
                RESULTS BUTTON
            ===================================== */}

        <Button

          variant="contained"

          onClick={() =>
            handleNavigation(
              "/results-history"
            )
          }

          sx={{

            height: "35px",

            background:
              isReshisactive
                ? "white"
                : "linear-gradient(135deg, #1e293b, #0f172a)",

            color:
              isReshisactive
                ? "#1e293b"
                : "white",

            fontFamily:
              "Poppins",

            fontSize:
              "12px",

            boxShadow:
              "none",

            borderRadius:
              "20px",

            fontWeight:
              "bolder",

            "&:hover": {

              background:
                "white",

              color:
                "#1e293b",

              boxShadow:
                "none"

            }

          }}
        >

          <LeaderboardIcon />

          Results

        </Button>


        {/* =====================================
                LOGIN / PROFILE BUTTON
            ===================================== */}

        <Button

          className="loginbutton"

          onClick={
            handleLoginClick
          }

          sx={{

            height:
              "30px",

            backgroundColor:
              "white",

            width:
              "100px",

            borderRadius:
              "5px",

            color:
              "black",

            fontWeight:
              "bolder",

            fontSize:
              "10px"

          }}
        >

          <PermIdentityIcon
            className="picon"
          />

          {
            student
              ? student.fname
              : "Log-in"
          }

        </Button>

        


      </div>

    </nav>

  );


};

export default Navbar;

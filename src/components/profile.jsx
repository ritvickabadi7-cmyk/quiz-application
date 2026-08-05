
import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import "./profile.css";

// MUI Icons
import PersonIcon from "@mui/icons-material/Person";
import EmailOutlinedIcon from "@mui/icons-material/EmailOutlined";
import PhoneOutlinedIcon from "@mui/icons-material/PhoneOutlined";
import SchoolOutlinedIcon from "@mui/icons-material/SchoolOutlined";
import CalendarMonthOutlinedIcon from "@mui/icons-material/CalendarMonthOutlined";
import VerifiedOutlinedIcon from "@mui/icons-material/VerifiedOutlined";
import AccessTimeOutlinedIcon from "@mui/icons-material/AccessTimeOutlined";
import PieChartIcon from "@mui/icons-material/PieChart";
import QuizOutlinedIcon from "@mui/icons-material/QuizOutlined";
import EmojiEventsOutlinedIcon from "@mui/icons-material/EmojiEventsOutlined";
import StarBorderOutlinedIcon from "@mui/icons-material/StarBorderOutlined";
import BarChartOutlinedIcon from "@mui/icons-material/BarChartOutlined";
import LogoutIcon from "@mui/icons-material/Logout";
import EditOutlinedIcon from "@mui/icons-material/EditOutlined";
import ArrowForwardIosIcon from "@mui/icons-material/ArrowForwardIos";
import MenuBookOutlinedIcon from "@mui/icons-material/MenuBookOutlined";
import SmsFailedIcon from '@mui/icons-material/SmsFailed';

import Button from "@mui/material/Button";

function Profile() {

    const navigate = useNavigate();
    const [performance, setPerformance] = useState({
        quizzes_taken: 0,
        quizzes_passed: 0,
        quizzes_failed: 0,
        average_score: 0,
    });
    const [showLogoutModal, setShowLogoutModal] = useState(false);
    const [showEditModal, setShowEditModal] = useState(false);
    const [errors, setErrors] = useState({});

    const [editForm, setEditForm] = useState({
        fname: "",
        lname: "",
        email: "",
        mobile: "",
        institute: "",
    });
    const [editErrors, setEditErrors] = useState({
        fname: "",
        lname: "",
        email: "",
        mobile: "",
        institute: "",
    });

    const [isSaving, setIsSaving] = useState(false);

    // Get logged-in student
    const [student, setStudent] = useState(
        JSON.parse(localStorage.getItem("student"))
    );
    useEffect(() => {
        if (!student) return;

        const fetchPerformance = async () => {
            try {
                const response = await fetch(
                    `http://localhost:5000/api/students/performance/${student.id}`
                );

                const data = await response.json();

                console.log("Profile Performance:", data);

                if (response.ok) {
                    setPerformance({
                        quizzes_taken: data.quizzes_taken || 0,
                        quizzes_passed: data.quizzes_passed || 0,
                        quizzes_failed: Number(data.quizzes_failed) || 0,
                        average_score: data.average_score || 0,

                    });
                } else {
                    console.error(
                        "Performance API Error:",
                        data.message
                    );
                }

            } catch (error) {
                console.error(
                    "Error fetching performance:",
                    error
                );
            }
        };

        fetchPerformance();

    }, [student]);

    // If user is not logged in
    if (!student) {
        return (
            <div className="profile-login">
                <PersonIcon />

                <h2>Please Login</h2>

                <p>
                    You need to login to view your profile.
                </p>

                <Button
                    variant="contained"
                    onClick={() => navigate("/login")}
                >
                    Go to Login
                </Button>
            </div>
        );
    }

    // Logout
    const handleLogout = () => {
        // Remove logged-in student
        localStorage.removeItem("student");

        // Remove current quiz result
        localStorage.removeItem("quizResult");

        // Close modal
        setShowLogoutModal(false);

        // Go to login page
        navigate("/home");

        // Reload page
        window.location.reload();
    };
    const handleEditMobileKeyDown = (e) => {

        // Allow control keys
        if (
            [
                "Backspace",
                "Delete",
                "Tab",
                "ArrowLeft",
                "ArrowRight",
                "Home",
                "End"
            ].includes(e.key)
        ) {
            return;
        }

        // Block letters & symbols
        if (!/^\d$/.test(e.key)) {

            e.preventDefault();

            setEditErrors((prev) => ({
                ...prev,
                mobile: "Only numbers are allowed."
            }));

            return;
        }

        // Prevent more than 10 digits
        if (editForm.mobile.length >= 10) {

            e.preventDefault();

            setEditErrors((prev) => ({
                ...prev,
                mobile: "Mobile number cannot be more than 10 digits."
            }));

            return;
        }

        // Clear error
        setEditErrors((prev) => ({
            ...prev,
            mobile: ""
        }));
    };


    const handleEditProfile = () => {

        setEditForm({
            fname: student.fname || "",
            lname: student.lname || "",
            email: student.email || "",
            mobile: student.mobile || "",
            institute: student.institute || "",
        });

        setShowEditModal(true);
    };
    const handleEditChange = (e) => {

        const { name, value } = e.target;

        setEditForm((prev) => ({
            ...prev,
            [name]: value,
        }));

        let error = "";

        switch (name) {

            case "fname":

                if (!value.trim()) {
                    error = "First name is required";
                }
                else if (!/^[A-Za-z ]+$/.test(value)) {
                    error = "Only alphabets are allowed";
                }

                break;

            case "lname":

                if (!value.trim()) {
                    error = "Last name is required";
                }
                else if (!/^[A-Za-z ]+$/.test(value)) {
                    error = "Only alphabets are allowed";
                }

                break;



            case "mobile":

                const mobileValue = value
                    .replace(/\D/g, "")
                    .slice(0, 10);

                setEditForm((prev) => ({
                    ...prev,
                    mobile: mobileValue,
                }));

                if (mobileValue.length > 0 && mobileValue.length < 10) {
                    error = "Mobile number must contain exactly 10 digits.";
                }

                break;

            case "institute":

                if (!value.trim()) {
                    error = "Institute is required";
                }

                break;

            default:
                break;
        }

        setEditErrors((prev) => ({
            ...prev,
            [name]: error,
        }));
    };
    const handleSaveProfile = async () => {
        // Prevent multiple clicks
        if (isSaving) return;

        const newErrors = {};

        // First Name
        if (!editForm.fname.trim()) {
            newErrors.fname = "First name is required.";
        } else if (!/^[A-Za-z ]+$/.test(editForm.fname)) {
            newErrors.fname = "Only alphabets are allowed.";
        }

        // Last Name
        if (!editForm.lname.trim()) {
            newErrors.lname = "Last name is required.";
        } else if (!/^[A-Za-z ]+$/.test(editForm.lname)) {
            newErrors.lname = "Only alphabets are allowed.";
        }

        // Email
        if (!editForm.email.trim()) {
            newErrors.email = "Email is required.";
        }

        // Mobile
        if (!editForm.mobile.trim()) {
            newErrors.mobile = "Mobile number is required.";
        } else if (!/^\d{10}$/.test(editForm.mobile)) {
            newErrors.mobile = "Mobile number must contain exactly 10 digits.";
        }

        // Institute
        if (!editForm.institute.trim()) {
            newErrors.institute = "Institute is required.";
        }

        // Stop if validation fails
        if (Object.keys(newErrors).length > 0) {
            setEditErrors(newErrors);
            return;
        }

        // Clear previous errors
        setEditErrors({});
        setIsSaving(true);

        try {
            const response = await fetch(
                `http://localhost:5000/api/students/${student.id}`,
                {
                    method: "PUT",
                    headers: {
                        "Content-Type": "application/json",
                    },
                    body: JSON.stringify({
                        fname: editForm.fname.trim(),
                        lname: editForm.lname.trim(),
                        email: editForm.email.trim(),
                        mobile: editForm.mobile.trim(),
                        institute: editForm.institute.trim(),
                    }),
                }
            );

            const data = await response.json();

            if (!response.ok) {
                throw new Error(data.message || "Failed to update profile.");
            }

            // Update localStorage
            localStorage.setItem(
                "student",
                JSON.stringify(data.student)
            );

            // Update state
            setStudent(data.student);

            // Notify Navbar/Home
            window.dispatchEvent(new Event("studentChanged"));

            // Close modal
            setShowEditModal(false);

            alert("Profile updated successfully!");

        } catch (error) {
            console.error("Profile Update Error:", error);
            alert(error.message || "Something went wrong.");
        } finally {
            setIsSaving(false);
        }
    }
    const firstLetter = student.fname
        ? student.fname.charAt(0).toUpperCase()
        : "U";

    return (
        <div className="profile-page">

            {/* =========================
                PAGE HEADER
            ========================= */}

            {/* <div className="profile-title-section">

                <div>
                    <div className="profile-title">
                        <PersonIcon />

                        <h1>My Profile</h1>
                    </div>

                    <p>
                        Manage your account information and
                        view your quiz activity
                    </p>
                </div>

                <Button
                    variant="contained"
                    startIcon={<EditOutlinedIcon />}
                    className="edit-profile-button"
                    sx={{
                        backgroundColor: "#4b1fa8",
                        borderRadius: "20px"
                    }}
                >
                    Edit Profile
                </Button>

            </div> */}


            {/* =========================
                MAIN PROFILE LAYOUT
            ========================= */}

            <div className="profile-layout">


                {/* =========================
                    LEFT PROFILE CARD
                ========================= */}

                <div className="profile-left">


                    {/* Profile Identity */}

                    <div className="profile-identity">


                        <div className="profile-avatar">
                            {firstLetter}
                        </div>

                        <h2>
                            {student.fname} {student.lname}
                        </h2>

                        <span className="student-badge">
                            Student
                        </span>

                    </div>


                    {/* Account Information */}

                    <div className="account-info">

                        <div className="account-item">

                            <div className="account-icon">
                                <CalendarMonthOutlinedIcon />
                            </div>

                            <div>
                                <span>Member from</span>

                                <strong>
                                    July 2025
                                </strong>
                            </div>

                        </div>


                        <div className="account-item">

                            <div className="account-icon">
                                <VerifiedOutlinedIcon />
                            </div>

                            <div>
                                <span>Account Status</span>

                                <strong>
                                    Verified
                                    <b className="verified-dot">
                                        ✓
                                    </b>
                                </strong>
                            </div>

                        </div>


                        <div className="account-item">

                            <div className="account-icon">
                                <AccessTimeOutlinedIcon />
                            </div>

                            <div>
                                <span>Last Login</span>

                                <strong>
                                    Today
                                </strong>
                            </div>

                        </div>

                    </div>


                    {/* Motivation */}

                    <div className="motivation">

                        <div className="quote-mark">
                            "
                        </div>

                        <p>
                            Keep learning, keep growing.
                            <br />
                            You're doing great! ✨
                        </p>

                        <div className="quote-mark quote-right">
                            "
                        </div>

                    </div>

                </div>


                {/* =========================
                    RIGHT SIDE
                ========================= */}

                <div className="profile-right">


                    {/* =========================
                        PERSONAL INFORMATION
                    ========================= */}

                    <div className="profile-section">

                        <div className="section-heading">

                            <div className="section-heading-icon">
                                <PersonIcon />
                            </div>

                            <div className="rightedit">
                                <h2>
                                    Personal Information
                                </h2>

                                {/* <p>
                                    Your personal details and
                                    contact information
                                </p> */}
                                <Button
                                    variant="contained"
                                    startIcon={<EditOutlinedIcon />}
                                    className="edit-profile-button"
                                    onClick={handleEditProfile}
                                    sx={{
                                        backgroundColor: "#1e293b",
                                        borderRadius: "20px"
                                    }}
                                >
                                    Edit Profile
                                </Button>
                            </div>

                        </div>


                        <div className="personal-grid">


                            {/* First Name */}

                            <div className="personal-item">

                                <div className="personal-icon">
                                    <PersonIcon />
                                </div>

                                <div className="personal-content">
                                    <span>
                                        First Name
                                    </span>

                                    <strong>
                                        {student.fname}
                                    </strong>
                                </div>

                            </div>


                            {/* Last Name */}

                            <div className="personal-item">

                                <div className="personal-icon">
                                    <PersonIcon />
                                </div>

                                <div className="personal-content">
                                    <span>
                                        Last Name
                                    </span>

                                    <strong>
                                        {student.lname}
                                    </strong>
                                </div>

                            </div>


                            {/* Email */}

                            <div className="personal-item">

                                <div className="personal-icon">
                                    <EmailOutlinedIcon />
                                </div>

                                <div className="personal-content">
                                    <span>
                                        Email Address
                                    </span>

                                    <strong>
                                        {student.email}
                                    </strong>
                                </div>

                            </div>


                            {/* Mobile */}

                            <div className="personal-item">

                                <div className="personal-icon">
                                    <PhoneOutlinedIcon />
                                </div>

                                <div className="personal-content">
                                    <span>
                                        Mobile Number
                                    </span>

                                    <strong>
                                        {student.mobile}
                                    </strong>
                                </div>

                            </div>


                            {/* Institute */}

                            <div className="personal-item full-width">

                                <div className="personal-icon">
                                    <SchoolOutlinedIcon />
                                </div>

                                <div className="personal-content">
                                    <span>
                                        Institute
                                    </span>

                                    <strong>
                                        {student.institute}
                                    </strong>
                                </div>

                            </div>

                        </div>

                    </div>


                    {/* =========================
                        QUIZ STATISTICS
                    ========================= */}

                    <div className="profile-section">

                        <div className="section-heading">

                            <div className="section-heading-icon">
                                <PieChartIcon />
                            </div>

                            <div>
                                <h2>
                                    Quiz Statistics
                                </h2>

                                <p>
                                    Your quiz performance overview
                                </p>
                            </div>

                        </div>


                        <div className="statistics-grid">


                            <div className="stat-card purple">

                                <div className="stat-icon">
                                    <QuizOutlinedIcon />
                                </div>

                                <div>
                                    <strong>{performance.quizzes_taken}</strong>
                                    <span>Quizzes Taken</span>
                                </div>

                            </div>


                            <div className="stat-card green">

                                <div className="stat-icon">
                                    <EmojiEventsOutlinedIcon />
                                </div>

                                <div>
                                    <strong>{performance.quizzes_passed}</strong>
                                    <span>Quizzes Passed</span>
                                </div>

                            </div>


                            <div className="stat-card orange">

                                <div className="stat-icon">
                                    <StarBorderOutlinedIcon />
                                </div>

                                <div>
                                    <strong>{performance.average_score}%</strong>
                                    <span>Average Score</span>
                                </div>

                            </div>


                            <div className="stat-card blue">

                                <div className="stat-icon">
                                    <SmsFailedIcon />
                                </div>

                                <div>
                                    <strong>{performance.quizzes_failed}</strong>
                                    <span>Quiz Failed</span>
                                </div>

                            </div>

                        </div>

                    </div>


                    {/* =========================
                        LOGOUT
                    ========================= */}

                    <button
                        className="profile-logout"
                        onClick={() => {
                            setShowLogoutModal(true)

                            // localStorage.removeItem("student");
                            // localStorage.removeItem("quizResult");

                            // navigate("/login");

                            // window.location.reload();
                        }}
                    >

                        <LogoutIcon />

                        <div>
                            <strong>
                                Logout
                            </strong>

                            <span>
                                Sign out from your account
                            </span>
                        </div>

                        <ArrowForwardIosIcon />

                    </button>

                </div>

            </div>
            {showEditModal && (

                <div className="edit-modal-overlay">

                    <div className="edit-modal">

                        <div className="edit-modal-header">

                            <div>
                                <h2>Edit Profile</h2>

                                <p>
                                    Update your personal information
                                </p>
                            </div>

                            <button
                                className="edit-modal-close"
                                onClick={() =>
                                    setShowEditModal(false)
                                }
                            >
                                ×
                            </button>

                        </div>


                        <div className="edit-form">

                            <div className="edit-form-row">

                                <div className="edit-form-group">

                                    <label>
                                        First Name
                                    </label>
                                    <input
                                        type="text"
                                        name="fname"
                                        value={editForm.fname}
                                        onChange={handleEditChange}
                                        className={
                                            editErrors.fname ? "error" : ""
                                        }
                                    />

                                    {editErrors.fname && (
                                        <span className="edit-error">
                                            {editErrors.fname}
                                        </span>
                                    )}





                                </div>


                                <div className="edit-form-group">

                                    <label>
                                        Last Name
                                    </label>

                                    <input
                                        type="text"
                                        name="lname"
                                        value={editForm.lname}
                                        onChange={handleEditChange}
                                        className={
                                            editErrors.lname ? "error" : ""
                                        }
                                        error={!!errors.lname}
                                        helperText={errors.lname}
                                    />

                                    {editErrors.lname && (
                                        <span className="edit-error">
                                            {editErrors.lname}
                                        </span>
                                    )}

                                </div>

                            </div>


                            <div className="edit-form-group">

                                <label>
                                    Email Address
                                </label>

                                <input
                                    type="email"
                                    name="email"
                                    value={editForm.email}
                                    readOnly
                                    className="email-readonly" />

                                {editErrors.email && (
                                    <span className="edit-error">
                                        {editErrors.email}
                                    </span>
                                )}

                            </div>


                            <div className="edit-form-group">

                                <label>
                                    Mobile Number
                                </label>

                                <input
                                    type="text"
                                    name="mobile"
                                    value={editForm.mobile}
                                    maxLength={10}
                                    onChange={handleEditChange}
                                    onKeyDown={handleEditMobileKeyDown}
                                    className={editErrors.mobile ? "error" : ""}
                                />

                                {editErrors.mobile && (
                                    <span className="edit-error">
                                        {editErrors.mobile}
                                    </span>
                                )}

                            </div>


                            <div className="edit-form-group">

                                <label>
                                    Institute
                                </label>

                                <input
                                    type="text"
                                    name="institute"
                                    value={editForm.institute}
                                    onChange={handleEditChange}
                                    className={
                                        editErrors.institute ? "error" : ""
                                    }
                                />

                                {editErrors.institute && (
                                    <span className="edit-error">
                                        {editErrors.institute}
                                    </span>
                                )}

                            </div>


                            <div className="edit-modal-actions">

                                <button
                                    className="edit-cancel-button"
                                    onClick={() =>
                                        setShowEditModal(false)
                                    }
                                >
                                    Cancel
                                </button>


                                <button
                                    className="edit-save-button"
                                    onClick={handleSaveProfile}
                                    disabled={
                                        isSaving ||
                                        !editForm.fname.trim() ||
                                        !editForm.lname.trim() ||
                                        !editForm.email.trim() ||
                                        !editForm.mobile.trim() ||
                                        !editForm.institute.trim()
                                    }
                                >
                                    {isSaving ? "Saving..." : "Save Changes"}
                                </button>

                            </div>

                        </div>

                    </div>

                </div>

            )}
            {/* =========================
    LOGOUT CONFIRMATION MODAL
========================= */}

            {showLogoutModal && (

                <div className="logout-modal-overlay">

                    <div className="logout-modal">

                        {/* Logout Icon */}

                        <div className="logout-modal-icon">
                            <LogoutIcon />
                        </div>


                        {/* Heading */}

                        <h2>
                            Logout?
                        </h2>


                        {/* Message */}

                        <p>
                            Are you sure you want to logout
                            from your account?
                        </p>


                        {/* Buttons */}

                        <div className="logout-modal-actions">

                            {/* Cancel */}

                            <button
                                className="logout-cancel-button"
                                onClick={() => setShowLogoutModal(false)}
                            >
                                Cancel
                            </button>


                            {/* Confirm */}

                            <button
                                className="logout-confirm-button"
                                onClick={handleLogout}
                            >
                                Yes, Logout
                            </button>

                        </div>

                    </div>

                </div>

            )}

        </div>
    );
};
// First letter for avatar



export default Profile;


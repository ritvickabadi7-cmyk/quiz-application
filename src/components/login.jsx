
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./Login.css";

function Login({ onClose }) {

    const navigate = useNavigate();

    const [formData, setFormData] = useState({
        email: "",
        password: ""
    });

    const [errors, setErrors] = useState({});
    const [message, setMessage] = useState("");


    // ==============================
    // HANDLE INPUT CHANGE
    // ==============================
    const handleChange = (e) => {

        const { name, value } = e.target;

        setFormData((prev) => ({
            ...prev,
            [name]: value
        }));

        if (value.trim() !== "") {

            setErrors((prevErrors) => ({
                ...prevErrors,
                [name]: ""
            }));

        }

        setMessage("");
    };


    // ==============================
    // HANDLE ENTER KEY
    // ==============================
    const handleKeyDown = (e) => {

        if (e.key === "Enter") {

            e.preventDefault();

            const form = e.target.form;

            const index = Array.prototype.indexOf.call(
                form.elements,
                e.target
            );

            if (form.elements[index + 1]) {

                form.elements[index + 1].focus();

            } else {

                form.requestSubmit();

            }

        }

    };


    // ==============================
    // HANDLE LOGIN
    // ==============================
    const handleSubmit = async (e) => {

        e.preventDefault();

        const newErrors = {};

        // Validate Email
        if (!formData.email.trim()) {

            newErrors.email =
                "Email is required.";

        }

        // Validate Password
        if (!formData.password.trim()) {

            newErrors.password =
                "Password is required.";

        }

        setErrors(newErrors);

        // Stop if validation errors exist
        if (Object.keys(newErrors).length > 0) {

            return;

        }


        try {

            console.log(
                "Sending login request..."
            );

            const response = await fetch(
                "http://localhost:5000/api/students/login",
                {
                    method: "POST",

                    headers: {
                        "Content-Type":
                            "application/json"
                    },

                    body: JSON.stringify({
                        email:
                            formData.email.trim(),

                        password:
                            formData.password
                    })
                }
            );


            console.log(
                "Login API Status:",
                response.status
            );


            const responseText =
                await response.text();


            console.log(
                "Backend Response:",
                responseText
            );


            let data = {};

            try {

                data =
                    JSON.parse(responseText);

            } catch (jsonError) {

                console.error(
                    "Backend did not return JSON:",
                    responseText
                );

            }


            // ==============================
            // LOGIN SUCCESS
            // ==============================
            if (response.ok) {

                setMessage(
                    "Login successful!"
                );


                // Save student information
                if (data.student) {

                    localStorage.setItem(
                        "student",
                        JSON.stringify(
                            data.student
                        )
                    );


                    // Notify Navbar
                    window.dispatchEvent(
                        new Event(
                            "studentChanged"
                        )
                    );

                }


                // Close login modal
                setTimeout(() => {

                    onClose();

                }, 1000);


                // Go to Home
                setTimeout(() => {

                    navigate("/home");

                }, 1200);

            } else {

                setMessage(
                    data.message ||
                    "Invalid email or password."
                );

            }


        } catch (error) {

            console.error(
                "LOGIN FETCH ERROR:",
                error
            );


            setMessage(
                "Unable to connect to the server."
            );

        }

    };


    // ==============================
    // GO TO REGISTRATION PAGE
    // ==============================
    const handleCreateAccount = () => {
        // Close the login modal
        onClose();

        // Navigate to registration page
        window.location.href = "/registration";
    };


    return (

        <div className="login-container">

            {/* Close Button */}




            <h1 className="login-header">
                Student Login
            </h1>


            <div className="login-form">

                <form
                    onSubmit={handleSubmit}
                    className="form-group"
                >


                    {/* EMAIL */}

                    <div>

                        <label>
                            Email
                        </label>

                        <input
                            className={
                                errors.email
                                    ? "input-error"
                                    : ""
                            }

                            type="email"

                            name="email"

                            value={
                                formData.email
                            }

                            onChange={
                                handleChange
                            }

                            onKeyDown={
                                handleKeyDown
                            }

                            placeholder={
                                errors.email
                                    ? errors.email
                                    : "Enter your email"
                            }

                        />

                    </div>


                    {/* PASSWORD */}

                    <div>

                        <label>
                            Password
                        </label>

                        <input
                            className={
                                errors.password
                                    ? "input-error"
                                    : ""
                            }

                            type="password"

                            name="password"

                            value={
                                formData.password
                            }

                            onChange={
                                handleChange
                            }

                            onKeyDown={
                                handleKeyDown
                            }

                            placeholder={
                                errors.password
                                    ? errors.password
                                    : "Enter your password"
                            }

                        />

                    </div>


                    {/* LOGIN BUTTON */}

                    <button
                        type="submit"
                        className="login-button"
                    >
                        Login
                    </button>


                    {/* LOGIN MESSAGE */}

                    {message && (

                        <p
                            className={
                                message ===
                                    "Login successful!"
                                    ? "login-success"
                                    : "login-error"
                            }
                        >
                            {message}
                        </p>

                    )}


                    {/* CREATE ACCOUNT */}

                    <p className="register-link">
                        Don't have an account?{" "}

                        <button
                            type="button"
                            className="create-account-link"
                            onClick={() => navigate("/registration")}
                        >
                            Create Account
                        </button>
                    </p>

                </form>

            </div>

        </div>

    );

}

export default Login;


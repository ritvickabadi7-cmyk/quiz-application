import { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./Registration.css";

function Registration() {
    const navigate = useNavigate();

    const [formData, setFormData] = useState({
        fname: "",
        lname: "",
        email: "",
        password: "",
        mobile: "",
        institute: ""
    });
    const [errors, setErrors] = useState({});
    const [message, setMessage] = useState("");
    const [mobileError, setMobileError] = useState("");
    const [emailError, setEmailError] = useState("");
    const handleKeyDown = (e) => {
        if (e.key === "Enter") {
            e.preventDefault();

            const form = e.target.form;
            const index = Array.prototype.indexOf.call(form, e.target);

            if (form.elements[index + 1]) {
                form.elements[index + 1].focus();
            }
        }
    };
    const handleMobileKeyDown = (e) => {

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

        // Block letters and symbols
        if (!/^\d$/.test(e.key)) {

            e.preventDefault();

            setMobileError(
                "Only numbers are allowed."
            );

            return;
        }

        // Block more than 10 digits
        if (formData.mobile.length >= 10) {

            e.preventDefault();

            setMobileError(
                "Mobile number cannot be more than 10 digits."
            );

            return;
        }

        // Clear error when typing valid digits
        setMobileError("");
    };

    // Handle input changes
    const handleChange = (e) => {
        const { name, value } = e.target;

        // Update form data
        setFormData({
            ...formData,
            [name]: value
        });

        // Remove red glow when field is filled
        if (value.trim() !== "") {
            setErrors((prevErrors) => ({
                ...prevErrors,
                [name]: ""
            }));
        }

        // EMAIL VALIDATION
        // EMAIL VALIDATION
        if (name === "email") {
            const emailRegex = /^[^\s@]+@[^\s@]+\.com$/;

            if (value.length > 0 && !emailRegex.test(value)) {
                setEmailError(
                    "Email must contain @ and end with .com"
                );
            } else {
                setEmailError("");
            }
        }
        if (name === "password") {

            const passwordRegex =
                /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&#]).{8,}$/;

            if (value.length > 0 && !passwordRegex.test(value)) {

                setErrors((prev) => ({
                    ...prev,
                    password:
                        "Password must contain uppercase, lowercase, number and special character."
                }));

            } else {

                setErrors((prev) => ({
                    ...prev,
                    password: ""
                }));
            }
        }

        // MOBILE VALIDATION
        if (name === "mobile") {

            const mobileValue = value
                .replace(/\D/g, "")
                .slice(0, 10);

            setFormData((prev) => ({
                ...prev,
                mobile: mobileValue,
            }));

            if (mobileValue.length > 0 && mobileValue.length < 10) {
                setMobileError(
                    "Mobile number must contain exactly 10 digits."
                );
            } else {
                setMobileError("");
            }

            return;
        }
    };


    // Handle form submission
    const handleSubmit = async (e) => {

        e.preventDefault();
        const newErrors = {};
        const passwordRegex =
            /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&#]).{8,}$/;

        if (!formData.fname.trim())
            newErrors.fname = "First name is required.";

        if (!formData.lname.trim())
            newErrors.lname = "Last name is required.";

        if (!formData.email.trim())
            newErrors.email = "Email is required.";

        if (!formData.password.trim()) {
            newErrors.password = "Password is required.";
        }
        else if (!passwordRegex.test(formData.password)) {
            newErrors.password =
                "Password must contain at least 8 characters, one uppercase letter, one lowercase letter, one number and one special character.";
        }

        if (!formData.mobile.trim())
            newErrors.mobile = "Mobile number is required.";

        if (!formData.institute)
            newErrors.institute = "Please select an institute.";

        setErrors(newErrors);

        if (Object.keys(newErrors).length > 0) {
            return;
        }

        // Check mobile number
        if (formData.mobile.length !== 10) {
            setMobileError(
                "Mobile number must contain exactly 10 digits."
            );
            return;
        }

        // Check email
        const emailRegex = /^[^\s@]+@[^\s@]+\.com$/;

        if (!emailRegex.test(formData.email)) {
            setEmailError(
                "Email must contain @ and end with .com"
            );
            return;
        }



        try {

            const response = await fetch(
                "http://localhost:5000/api/students",
                {
                    method: "POST",

                    headers: {
                        "Content-Type": "application/json"
                    },

                    body: JSON.stringify(formData)
                }
            );

            const data = await response.json();

            if (response.ok) {

                setMessage("Registration successful!");

                // Save the registered student
                localStorage.setItem(
                    "student",
                    JSON.stringify(data.student)
                );
                window.dispatchEvent(
                    new Event("studentChanged")
                );

                console.log("Student saved:", data.student);

                setTimeout(() => {
                    navigate("/home");
                }, 2000);
            } else {

                setMessage(
                    data.message ||
                    "Registration failed"
                );
            }
            // Clear form
            setFormData({
                fname: "",
                lname: "",
                email: "",
                password: "",
                mobile: "",
                institute: ""
            });

            setEmailError("");
            setMobileError("");



        } catch (error) {

            console.error(
                "Error:",
                error
            );

            setMessage(
                "Unable to connect to the server"
            );
        }
    };


    return (
        <div className="registration-pag">
            <div className="registration-container">

                <h1>Student Registration</h1>
                <div className="registration-form">
                    <form onSubmit={handleSubmit} className="form-group">

                        {/* FIRST NAME */}
                        <div>
                            <label>
                                First Name
                            </label>

                            <input
                                className={errors.fname ? "input-error" : ""}
                                type="text"
                                name="fname"
                                value={formData.fname}
                                onChange={handleChange}
                                onKeyDown={handleKeyDown}
                                placeholder={errors.fname ? errors.fname : "Enter your first name"}

                            />
                            {/* {errors.fname && (
                                <p className="field-error">{errors.fname}</p>
                            )} */}
                        </div>


                        {/* LAST NAME */}
                        <div>
                            <label>
                                Last Name
                            </label>

                            <input
                                className={errors.lname ? "input-error" : ""}
                                type="text"
                                name="lname"
                                value={formData.lname}
                                onChange={handleChange}
                                onKeyDown={handleKeyDown}
                                placeholder={errors.lname ? errors.lname : "Enter your last name"}

                            />
                            {/* {errors.lname && (
                                <p className="field-error">{errors.lname}</p>
                            )} */}
                        </div>


                        {/* EMAIL */}
                        <div>
                            <label>
                                Email
                            </label>

                            <input
                                className={errors.email ? "input-error" : ""}
                                type="email"
                                name="email"
                                value={formData.email}
                                onChange={handleChange}
                                onKeyDown={handleKeyDown}
                                placeholder={errors.email ? errors.email : "Enter your email"}


                            />

                            {emailError && (
                                <p
                                    style={{
                                        color: "red",
                                        fontSize: "14px"
                                    }}
                                >
                                    {emailError}
                                </p>
                            )}
                            {/* {(errors.email || emailError) && (
                                <p className="field-error">
                                    {errors.email || emailError}
                                </p>
                            )} */}
                        </div>


                        {/* PASSWORD */}
                        <div>
                            <label>
                                Password
                            </label>

                            <input
                                className={errors.password ? "input-error" : ""}
                                type="password"
                                name="password"
                                value={formData.password}
                                onChange={handleChange}
                                onKeyDown={handleKeyDown}
                                placeholder={errors.password ? errors.password : "Enter your password"}

                            />
                            {errors.password && (
                                <p
                                    style={{
                                        color: "red",
                                        fontSize: "14px"
                                    }}
                                >
                                    {errors.password}
                                </p>
                            )}
                            {/* {errors.password && (
                                <p className="field-error">{errors.password}</p>
                            )} */}
                        </div>


                        {/* MOBILE */}
                        <div>
                            <label>
                                Mobile
                            </label>

                            <input
                                className={errors.mobile ? "input-error" : ""}
                                type="text"
                                name="mobile"
                                value={formData.mobile}
                                maxLength={10}
                                onChange={handleChange}
                                onKeyDown={handleMobileKeyDown}
                                placeholder={
                                    errors.mobile
                                        ? errors.mobile
                                        : "Enter your mobile number"
                                }
                            />


                            {mobileError && (
                                <p
                                    style={{
                                        color: "red",
                                        fontSize: "14px"
                                    }}
                                >
                                    {mobileError}
                                </p>
                            )}
                            {/* {(errors.mobile || mobileError) && (
                                <p className="field-error">
                                    {errors.mobile || mobileError}
                                </p>
                            )} */}
                        </div>


                        {/* INSTITUTE */}
                        <div>
                            <label>
                                Institute
                            </label>

                            <select
                                className={errors.institute ? "input-error" : ""}
                                name="institute"
                                value={formData.institute}
                                onChange={handleChange}

                            >
                                <option value="">
                                    Select Institute
                                </option>

                                <option value="ABC College">
                                    ABC College
                                </option>

                                <option value="XYZ College">
                                    XYZ College
                                </option>

                                <option value="Other">
                                    Other
                                </option>
                            </select>
                            {/* {errors.institute && (
                                <p className="field-error">{errors.institute}</p>
                            )} */}
                        </div>


                        {/* SUBMIT */}
                        <button type="submit" className="register-button">
                            Register
                        </button>
                        {message && (
                            <p
                                className={
                                    message === "Registration successful!"
                                        ? "registration-success"
                                        : "registration-error"
                                }
                            >
                                {message}
                            </p>
                        )}

                    </form>
                </div>



                {/* SUCCESS / ERROR MESSAGE */}
                {/* {message && (
                    <p
                        className={
                            message === "Registration successful!"
                                ? "registration-success"
                                : "registration-error"
                        }
                    >
                        {message}
                    </p>
                )} */}

            </div>
        </div>

    );
}

export default Registration;


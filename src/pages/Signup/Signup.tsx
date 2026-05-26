import { useEffect, useState } from "react";
import axios from "axios";
import Form from "../../components/Form/Form";
import type { Input, SignupData } from "../../Interfaces/Interfaces";
import AuthContainer from "../../components/AuthContainer/AuthContainer";
import "./SingUp.css";
import { useNavigate } from "react-router-dom";

export default function Signup() {
  const [data, setData] = useState<SignupData>({
    email: "",
  firstName: "",
  lastName: "",
  password: "",
  rePassword: "",
  image: null,
  });

  const dataHandle = (d: SignupData) => setData(d);
const navigate =useNavigate()
  const inputs: Array<Input> = [
    { name: "firstName", type: "text", placeholder: "First Name", label: "Name" },
        { name: "lastName", type: "text", placeholder: "Last Name", label: "" },
    { name: "email", type: "email", placeholder: "Enter your email", label: "Email" },
    { name: "password", type: "password", placeholder: "Enter password", label: "Password" },
    { name: "rePassword", type: "password", placeholder: "Re-enter your password", label: "" },

  ];

useEffect(() => {
  if (data.email && data.password && data.firstName && data.lastName) {
    const formData = new FormData();
    formData.append("first_name", data.firstName);
    formData.append("last_name", data.lastName);
    formData.append("user_name", data.firstName);
    formData.append("email", data.email);
    formData.append("password", data.password);
    formData.append("password_confirmation", data.rePassword);

    if (data.image) formData.append("profile_image", data.image);

    axios
      .post("https://dashboard-i552.onrender.com/api/register" , formData ,{
        headers:{
          "Accept":'applicatin/json',
          "Content-Type":'multipart/form-data'
        }
      })
      .then((res) => {console.log(res.data)
        localStorage.setItem('token',res.data.data.token)
        localStorage.setItem("user", JSON.stringify(res.data.data.user));
         navigate('/dashboard')
      })
      .catch((err) => console.log(err));
     
  }
}, [data]);


  return (
    <AuthContainer
      title="SIGN UP"
      description="Fill in the following fields to create an account."
      buttonText="SIGN UP"
      img="/assets/images/logo (1).png"
       desc="Do you have an account? "
      link=" Sign in"
      linkTo="/"
    >
      <Form<SignupData> fields={inputs} dataHandle={dataHandle} isSignUp={true} />
    </AuthContainer>
  );
}

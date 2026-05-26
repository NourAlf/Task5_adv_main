import { useEffect, useState } from "react";
import axios from "axios";
import Form from "../../components/Form/Form";
import './LogIn.css'

import type { Input, LoginData } from "../../Interfaces/Interfaces";
import AuthContainer from "../../components/AuthContainer/AuthContainer";
import { useNavigate } from "react-router-dom";

export default function LogIn() {
  const [data, setData] = useState<LoginData>({
    email: "",
    password: ""
  });
  const navigate = useNavigate()

  const dataHandle = (d: LoginData) => setData(d);

  const inputs: Array<Input> = [
    { name: "email", type: "email", placeholder: "Enter your email", label: "Email" },
    { name: "password", type: "password", placeholder: "Enter your password", label: "Password" }
  ];

  useEffect(() => {
    if (data.email && data.password) {
      axios.post("https://dashboard-i552.onrender.com/api/login", data, {
        headers: {
          "Accept": 'applicatin/json',
          "Content-Type": 'applicatin/json'
        }
      })
        .then(res => {
          console.log(res.data)
          localStorage.setItem('token', res.data.token)
          localStorage.setItem("user", JSON.stringify(res.data.user));
          navigate('/dashboard')
        })
        .catch(err => console.log(err));


    }
  }, [data]);

  return (

    <AuthContainer
      title="SIGN IN"
      description="Enter your credentials to access your account"
      buttonText="SIGN IN"
      img="/assets/images/logo (1).png"
      desc="Don’t have an account?"
      link=" Create one"
      linkTo="/signup"


    >
      <Form<LoginData> fields={inputs} dataHandle={dataHandle} />
    </AuthContainer>

  );
}

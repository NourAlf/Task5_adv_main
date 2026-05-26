import { Card, Button } from "react-bootstrap";
import "./AuthContainer.css";
import type { AuthContainerProps } from "../../Interfaces/Interfaces";
import { Link } from "react-router-dom";


export default function AuthContainer({
  title,
  description,
  buttonText,
  img,
  desc,
  link,
  linkTo,
  children,

}: AuthContainerProps) {
  return (
    <div className="auth-page d-flex justify-content-center align-items-center p-3">

      <Card className=" shadow-custom px-3 p-md-5">

        <img
          src={img}
          className="logo mx-auto d-block"
          alt="logo-image"
        />

        <h3 className="text-center fw-semibold title">{title}</h3>
        <p className="text-center fs-6 text-muted des">{description}</p>

        {children}

        <Button
          variant="warning"
          type="submit"
          form="auth-form"
          className=" mt-3 mx-3 text-white btn-14"
        >
          {buttonText}
        </Button>
        <p className="text-center mt-4 btn-14 fw-semibold text-black">{desc}<Link to={linkTo} className="btn-color">{link}</Link></p>

      </Card>

    </div>
  );
}

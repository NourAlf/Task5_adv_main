import { useState, type ChangeEvent, type FormEvent } from "react";
import { Form as RBForm, Row, Col } from "react-bootstrap";
import "./Form.css";
import type { FormProp } from "../../Interfaces/Interfaces";
import UploadImage from "../UploadImage/UploadImage";

export default function Form<T>({
  fields,
  dataHandle,
  isSignUp = false,
}: FormProp<T> & { isSignUp?: boolean }) {
  const [data, setData] = useState<any>({});

  const handleChange = (event: ChangeEvent<HTMLInputElement>) => {
    const { name, type, files, value } = event.target;

    if (type === "file") {
      setData({ ...data, [name]: files ? files[0] : null });
    } else {
      setData({ ...data, [name]: value });
    }
  };

  const sendData = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    dataHandle(data);
  };




  return (
    <RBForm id="auth-form" onSubmit={sendData} className="w-100 px-3">

    
      {isSignUp && fields.length >= 2 && (
        <Row className="mb-3 g-2 d-flex align-items-end">
          <Col xs={6}>
            <RBForm.Group>
              <RBForm.Label className="label">{fields[0]?.label}</RBForm.Label>
              <RBForm.Control
                type={fields[0]?.type}
                name={fields[0]?.name}
                placeholder={fields[0]?.placeholder}
                onChange={handleChange}
              
              />
            </RBForm.Group>
          </Col>
          <Col xs={6}>
            <RBForm.Group>
              <RBForm.Label className="label">{fields[1]?.label}</RBForm.Label>
              <RBForm.Control
                type={fields[1]?.type}
                name={fields[1]?.name}
                placeholder={fields[1]?.placeholder}
                onChange={handleChange}
           
              />
            </RBForm.Group>
          </Col>
        </Row>
      )}


      {fields[isSignUp ? 2 : 0] && (
        <RBForm.Group className="mb-3">
          {fields[isSignUp ? 2 : 0]?.label && (
            <RBForm.Label className="label">{fields[isSignUp ? 2 : 0]?.label}</RBForm.Label>
          )}
          <RBForm.Control
            type={fields[isSignUp ? 2 : 0]?.type}
            name={fields[isSignUp ? 2 : 0]?.name}
            placeholder={fields[isSignUp ? 2 : 0]?.placeholder}
            onChange={handleChange}
          
          />
        </RBForm.Group>
      )}


      {isSignUp && fields.length >= 5 && (
        <Row className="mb-3 g-2 d-flex align-items-end">
          <Col xs={6}>
            <RBForm.Group>
              <RBForm.Label className="label">{fields[3]?.label}</RBForm.Label>
              <RBForm.Control
                type={fields[3]?.type}
                name={fields[3]?.name}
                placeholder={fields[3]?.placeholder}
                onChange={handleChange}
            
              />
            </RBForm.Group>
          </Col>
          <Col xs={6}>
            <RBForm.Group>
              <RBForm.Label className="label">{fields[4]?.label}</RBForm.Label>
              <RBForm.Control
                type={fields[4]?.type}
                name={fields[4]?.name}
                placeholder={fields[4]?.placeholder}
                onChange={handleChange}
     
              />
            </RBForm.Group>
          </Col>
        </Row>
      )}
    {isSignUp && (
        <UploadImage
          label="Profile Image"
          height="100px"
          width="100px"
           labelClassName="label-signup"
          onChange={(file: File) => setData({ ...data, image: file })}
        />
      )}
  
      {fields.slice(isSignUp ? 5 : 1).map((input, index) => (
        <RBForm.Group className="mb-3" key={index}>
          {input.label && <RBForm.Label className="label">{input.label}</RBForm.Label>}
          <RBForm.Control
            type={input.type}
            name={input.name}
            placeholder={input.placeholder}
            onChange={handleChange}
     
          />
        </RBForm.Group>
      ))}
    </RBForm>
  );
}

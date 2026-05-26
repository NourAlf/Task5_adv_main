import { useState, useEffect } from "react";
import { CloudArrowUp } from "react-bootstrap-icons";
import "./UploadImage.css"; 
import type { UploadImageProps } from "../../Interfaces/Interfaces";

export default function UploadImage({ 
  onChange, 
  initialImage, 
  label = "Upload Image", 
  height = "auto",
  width = "100%" ,
    labelClassName = ""
  
}: UploadImageProps) {
  const [preview, setPreview] = useState<string | null>(null);

  useEffect(() => {
    if (initialImage) {
      setPreview(initialImage);
    }
  }, [initialImage]);

  const handleSelect = (e: any) => {
    const file = e.target.files[0];
    if (file) {
      setPreview(URL.createObjectURL(file));
      onChange(file);
    }
  };

  return (
    
    <div className="d-flex flex-column mb-3" style={{ width: width }}>
      
      {label && (
        <label className={` text-muted fw-medium mb-2 ${labelClassName}`} >
          {label}
        </label>
      )}
      
      <div
        className="upload-box d-flex align-items-center justify-content-center"
      
        style={{ height: height }} 
        onClick={() => document.getElementById("uploadInput")?.click()}
      >
        {preview ? (
          <img 
            src={preview} 
            alt="preview" 
            className="preview-img"
          />
        ) : (
          <div className="text-center">
            <CloudArrowUp size={40} color="#FEAF00" />
            
          </div>
        )}
      </div>

      <input
        type="file"
        id="uploadInput"
        accept="image/*"
        className="d-none"
        onChange={handleSelect}
      />
    </div>
  );
}
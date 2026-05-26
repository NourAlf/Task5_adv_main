 export interface Input {
  label: string;
  type: string;
  name: string;
  placeholder: string
}

export interface FormProp<T = any> {
  fields: Array<Input>;
  dataHandle: (data: T) => void;
}
export interface LoginData{
    email:string
    password:string
}
 export interface AuthContainerProps {
  title: string;
  description: string;
  buttonText: string;
  img: string;
  desc:string;
  link:string;
  linkTo:string
  children: React.ReactNode;
  
}
export interface SignupData {
  email: string;
  firstName: "",
  lastName: "",
  password: "",
  rePassword: "",
  image: File | null;
}
export interface Product {
  id: number;
  name: string;
  price: string; 
  image_url: string;
  created_at: string;
  updated_at: string;
}

export interface PaginationMeta {
  current_page: number;
  last_page: number;
  total: number;
  per_page: number;
}
export interface User {
  id: number;
  first_name: string;
  last_name: string;
  user_name: string;
  email: string;
  profile_image_url: string;
}

export interface SidebarProps {
  user: User;
}
export interface UploadImageProps {
  onChange: (file: File) => void;
  initialImage?: string | null;
  label?: string;
  height?: string;
  width?: string;
   labelClassName?: string; 
}
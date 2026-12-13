import FormComponent from "./AuthFormComponent"
import useAuthForm from "../hooks/useAuthForm";

export default function LoginPage() {
  const auth = useAuthForm("login");
  return <FormComponent {...auth} currentPage="Login" nextPage="register" />;
}

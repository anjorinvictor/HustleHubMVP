import { LoginForm } from "../AuthForms";

export default function AuthFormsExample() {
  return (
    <LoginForm 
      onSubmit={(data) => console.log("Login submitted:", data)} 
      isLoading={false}
    />
  );
}

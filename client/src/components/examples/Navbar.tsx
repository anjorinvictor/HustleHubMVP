import { Navbar } from "../Navbar";

export default function NavbarExample() {
  return (
    <div className="space-y-4">
      <p className="text-sm text-muted-foreground px-4">Logged Out State:</p>
      <Navbar isLoggedIn={false} />
      <p className="text-sm text-muted-foreground px-4 pt-4">Logged In State:</p>
      <Navbar 
        isLoggedIn={true} 
        userName="Chioma" 
        onLogout={() => console.log("Logout clicked")} 
      />
    </div>
  );
}

import { Header } from "../Header";
import { ThemeProvider } from "../ThemeProvider";

export default function HeaderExample() {
  const user = {
    name: "John Doe",
    avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=john"
  };

  return (
    <ThemeProvider>
      <div className="min-h-screen">
        <Header
          user={user}
          onSignIn={() => console.log("Sign in clicked")}
          onSignOut={() => console.log("Sign out clicked")}
        />
        <div className="container mx-auto px-4 py-8">
          <p className="text-muted-foreground">Header content below...</p>
        </div>
      </div>
    </ThemeProvider>
  );
}

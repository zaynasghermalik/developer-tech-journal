import PostView from "../../pages/PostView";
import { ThemeProvider } from "../ThemeProvider";

export default function PostViewExample() {
  return (
    <ThemeProvider>
      <PostView />
    </ThemeProvider>
  );
}

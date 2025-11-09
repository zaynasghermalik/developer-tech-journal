import NewPost from "../../pages/NewPost";
import { ThemeProvider } from "../ThemeProvider";

export default function NewPostExample() {
  return (
    <ThemeProvider>
      <NewPost />
    </ThemeProvider>
  );
}

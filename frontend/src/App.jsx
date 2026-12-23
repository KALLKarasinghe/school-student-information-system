import Login from "./pages/Login.jsx";
import AddEditStudent from "./pages/Students/addeditStudent.jsx";
import SubjectAndResult from "./pages/Subject & Result/SubjectAndResult.jsx";

export default function App() {
  const path = window.location.pathname.replace(/\/+$/, "") || "/";

  if (path === "/subjects") {
    return <SubjectAndResult />;
  }

  if (path === "/students") {
    return <AddEditStudent />;
  }

  return <Login />;
}

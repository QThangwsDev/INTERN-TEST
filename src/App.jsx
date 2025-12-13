import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import ProtectedRoute from "./components/ProtectedRoute";
import { AuthProvider } from "./context/AuthContext";

import Login from "./pages/Login";
import CourseList from "./pages/CourseList";
import AddCourse from "./pages/AddCourse";     // ← Thêm mới
import EditCourse from "./pages/EditCourse";   // ← Thêm mới

const App = () => {
  return (
    <AuthProvider>
      <BrowserRouter>
        <Routes>
          {/* Redirect từ root về trang courses */}
          <Route path="/" element={<Navigate to="/courses" replace />} />

          {/* Login */}
          <Route path="/login" element={<Login />} />

          {/*Protected khi chua login*/}
          <Route element={<ProtectedRoute />}>
            <Route path="/courses" element={<CourseList />} />
            <Route path="/courses/add" element={<AddCourse />} />       
            <Route path="/courses/edit/:id" element={<EditCourse />} /> 
          </Route>

          
          <Route path="*" element={<div style={{ padding: 50, textAlign: "center", fontSize: 24 }}>404 - Page Not Found</div>} />
        </Routes>
      </BrowserRouter>
    </AuthProvider>
  );
};

export default App;
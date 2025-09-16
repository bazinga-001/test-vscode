import * as React from "react";
import { Routes, Route } from "react-router-dom";
import "./App.css";
import AllCourses from "./views/AllCourses";
import EnrolledCourses from "./views/EnrolledCourses";
import MenuBar from "./src/components/MenuBar";

export default function App() {
  return (
    <div>
      <MenuBar />
      <Routes>
        <Route path="/allcourses" element={<AllCourses />} />
        <Route path="/enrolled-courses" element={<EnrolledCourses />} />
      </Routes>
    </div>
  );
}

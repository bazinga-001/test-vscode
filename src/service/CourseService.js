import axios from "axios";

export const courseService = {
  getAllCourses: function () {
    return axios.get(""); // Promise Object
  },
  getEnrolledCourses: function () {},
  enrollCourse: function () {},
  dropCourse: function () {},
};

import React from "react";
import CourseTable from "../components/CourseTable";
import { courseService } from "../service/CourseService";

class AllCourses extends React.Component {
  state = {
    courses: [],
  };
  componentDidMount() {
    courseService
      .getAllCourses()
      .then((response) => {
        this.setState({ courses: response.data });
      })
      .catch((error) => {
        console.error(error);
      });
  }

  render() {
    return (
      <div>
        <CourseTable courses={this.state.courses} />
      </div>
    );
  }
}

export default AllCourses;

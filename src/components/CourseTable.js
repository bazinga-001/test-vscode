import * as React from "react";
import Table from "@mui/material/Table";
import TableBody from "@mui/material/TableBody";
import TableCell from "@mui/material/TableCell";
import TableContainer from "@mui/material/TableContainer";
import TableHead from "@mui/material/TableHead";
import TableRow from "@mui/material/TableRow";
import Paper from "@mui/material/Paper";

export default function CourseTable(props) {
  return (
    <TableContainer component={Paper}>
      <Table sx={{ minWidth: 650 }} aria-label="simple table">
        <TableHead>
          <TableRow>
            <TableCell>Number</TableCell>
            <TableCell>Course Name</TableCell>
            <TableCell>Course Content</TableCell>
            <TableCell>Course Location</TableCell>
            <TableCell>Teacher Id</TableCell>
          </TableRow>
        </TableHead>
        <TableBody>
          {props.courses.map((course, index) => (
            <TableRow
              key={index}
              sx={{ "&:last-child td, &:last-child th": { border: 0 } }}
            >
              <TableCell component="th" scope="row">
                {index + 1}
              </TableCell>
              <TableCell align="right">{course.courseName}</TableCell>
              <TableCell align="right">{course.courseContent}</TableCell>
              <TableCell align="right">{course.courseLoaction}</TableCell>
              <TableCell align="right">{course.TeacherId}</TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </TableContainer>
  );
}

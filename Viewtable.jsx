import {
  Button,
  Card,
  CardBody,
  CardFooter,
  CardHeader,
  Container,
  Table,
} from "react-bootstrap";
import { useNavigate } from "react-router-dom";
import { useState } from "react";

function ViewTable() {
  const navigate = useNavigate();
  const [users, setUsers] = useState(
    JSON.parse(localStorage.getItem("users")) || []
  );
  function handleEdit(index) {
    navigate("/e", { state: { index: index } });
  }

  return (
    <>
      <Container>
        <Card>
          <CardHeader className="d-flex align-items-center">
            <Button
              className="bi bi-arrow-left btn-warning me-2"
              onClick={() => navigate("/")}
            ></Button>
            <h1>
              {" "}
              View Users Here{" "}
              <sup style={{ fontSize: "15px" }}>{users.length}</sup>
            </h1>
          </CardHeader>
          <CardBody>
            <Table bordered hover striped responsive>
              <thead>
                <tr>
                  <th>#</th>
                  <th>Name</th>
                  <th>Age</th>
                  <th>Place</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {users.map((user, index) => {
                  return (
                    <tr key={index}>
                      <td>{index + 1}</td>
                      <td>{user.userName}</td>
                      <td>{user.userAge}</td>
                      <td>{user.userPlace}</td>
                      <td className="d-flex justify-content-evenly">
                        <Button
                          className="btn-info bi-pencil"
                          onClick={() => handleEdit(index)}
                        ></Button>
                        <Button className="btn-danger bi-trash" onClick={handleDelete()}></Button>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </Table>
          </CardBody>
        </Card>
      </Container>
    </>
  );
}

export default ViewTable;

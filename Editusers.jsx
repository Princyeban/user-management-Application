import {
  Button,
  Card,
  CardBody,
  CardFooter,
  CardHeader,
  Container,
  Form,
  FormControl,
} from "react-bootstrap";
import { useEffect, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";

function Editusers() {
  const navigate = useNavigate();
  const location = useLocation();
  const editIndex = location?.state?.index;
  const [editUser, setEditUser] = useState({
    userName: "",
    userAge: "",
    userPlace: "",
  });
  const [users, setUsers] = useState(
    JSON.parse(localStorage.getItem("users")) || []
  );

  useEffect(() => {
    setEditUser(users.filter((user, index) => editIndex === index).at(0));
  }, []);

  function handleSubmit(event) {
    event.preventDefault();
    const updatedUsers = users.map((user, index) => {
      if (editIndex === index) {
        return editUser;
      } else {
        return user;
      }
    });
    setUsers(updatedUsers);
    localStorage.setItem("users", JSON.stringify(updatedUsers));
    setEditUser({
      userName: "",
      userAge: "",
      userPlace: "",
    });
    navigate("/v");
  }
  return (
    <>
      <Container>
        <Card>
          <CardHeader className="d-flex align-items-center">
            <div className="btn-group">
              <Button
                className="bi bi-arrow-left btn-warning"
                style={{ marginRight: "-18px" }}
                onClick={() => navigate("/v")}
              ></Button>
              <Button
                className="bi bi-table btn-warning me-2"
                onClick={() => navigate("/v")}
              ></Button>
            </div>
            <h1>Update Details Here....</h1>
          </CardHeader>
          <Form onSubmit={(event) => handleSubmit(event)}>
            <CardBody>
              <FormControl
                type="text"
                placeholder="Enter your new name"
                name="userName"
                value={editUser.userName}
                className="mb-1"
                onChange={(event) =>
                  setEditUser({
                    ...editUser,
                    [event.target.name]: event.target.value,
                  })
                }
              />
              <FormControl
                type="number"
                placeholder="Enter your new age"
                name="userAge"
                className="mb-1"
                value={editUser.userAge}
                onChange={(event) =>
                  setEditUser({
                    ...editUser,
                    [event.target.name]: Number(event.target.value),
                  })
                }
              />
              <FormControl
                type="text"
                placeholder="Enter your new place"
                name="userPlace"
                className="mb-1"
                value={editUser.userPlace}
                onChange={(event) =>
                  setEditUser({
                    ...editUser,
                    [event.target.name]: event.target.value,
                  })
                }
              />
            </CardBody>
            <CardFooter>
              <Button variant="success" type="submit">
                Update
              </Button>
            </CardFooter>
          </Form>
        </Card>
      </Container>
    </>
  );
}

export default Editusers;

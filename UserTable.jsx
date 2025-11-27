import { Button,Card,CardBody,CardFooter,CardHeader,Container,Form,FormControl,Table } from "react-bootstrap";

function UserTable(){
    return(
        <>
        <Container>
            <Card>
                <CardHeader>
                    <h1> View Users Here</h1>
                </CardHeader>
                <CardBody>
                    <Table  bordered hover striped responsive>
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
                            <tr>
                                <td>1</td>
                                <td>Eban</td>
                                <td>20</td>
                                <td>TVM</td>
                                <td>
                                    <Button className="btn-info bi-pencil "></Button>
                                    <Button className="btn-danger bi-trash"></Button>
                                </td>
                            </tr>
                        </tbody>
                    </Table>
                </CardBody>
                </Card>
                </Container></>
    );
}

export default UserTable;
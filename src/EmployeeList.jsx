import EmployeeFilter from './EmployeeFilter.jsx';
import EmployeeAdd from './EmployeeAdd.jsx';

class EmployeeRow extends React.Component {
  constructor(props) {
    super(props);

    this.state = {
      modalVisible: false,
    };

    this.toggleModal = this.toggleModal.bind(this);
  }

  toggleModal() {
    this.setState({
      modalVisible: !this.state.modalVisible,
    });
  }

  render() {
    const employee = this.props.employee;

    return (
      <tr>
        <td>{employee.firstName}</td>
        <td>{employee.lastName}</td>
        <td>{employee.extension}</td>
        <td>{employee.email}</td>
        <td>{employee.title}</td>
        <td>{employee.dateHired}</td>
        <td>{employee.currentlyEmployed ? 'Yes' : 'No'}</td>

        <td>
          <Button variant="danger" onClick={this.toggleModal}>
            X
          </Button>

          <Modal show={this.state.modalVisible} onHide={this.toggleModal}>
            <Modal.Header closeButton>
              <Modal.Title>Delete Employee?</Modal.Title>
            </Modal.Header>

            <Modal.Body>
              Are you sure you want to delete this employee?
            </Modal.Body>

            <Modal.Footer>
              <Button variant="danger" onClick={this.toggleModal}>
                Cancel
              </Button>

              <Button
                variant="success"
                onClick={() => {
                  this.toggleModal();
                  this.props.deleteEmployee(employee.id);
                }}
              >
                Yes
              </Button>
            </Modal.Footer>
          </Modal>
        </td>
      </tr>
    );
  }
}

function EmployeeTable(props) {
  const employeeRows = props.employees.map(employee => (
    <EmployeeRow key={employee.id} employee={employee} />
  ));

  return (
    <table border="1">
      <thead>
        <tr>
          <th>Name</th>
          <th>Extension</th>
          <th>Email</th>
          <th>Title</th>
        </tr>
      </thead>
      <tbody>{employeeRows}</tbody>
    </table>
  );
}

export default class EmployeeList extends React.Component {
  constructor() {
    super();

    this.state = {
      employees: [
        {
          id: 1,
          name: 'John Doe',
          extension: '1234',
          email: 'john@example.com',
          title: 'Manager',
        },
        {
          id: 2,
          name: 'Jane Smith',
          extension: '5678',
          email: 'jane@example.com',
          title: 'Developer',
        },
      ],
    };
  }

  render() {
    return (
      <React.Fragment>
        <h1>Employee Management Application</h1>
        <EmployeeFilter />
        <hr />
        <EmployeeTable employees={this.state.employees} />
        <hr />
        <EmployeeAdd />
      </React.Fragment>
    );
  }
}
function Projects() {
  return (
    <div className="page">
      <h1>My Projects</h1>

      <div className="projects-container">

        <div className="project-card">
          <h2>Nova Tech</h2>

          <p>
            Nova is a technology business website focused on selling and
            showcasing modern tech products.
          </p>
        </div>

        <div className="project-card">
          <h2>To-Do List</h2>

          <p>
            A simple application that allows users to add, manage,
            and organize their daily tasks.
          </p>
        </div>

        <div className="project-card">
          <h2>Simple Calculator</h2>

          <p>
            A calculator application that performs basic mathematical
            operations such as addition, subtraction, multiplication,
            and division.
          </p>
        </div>

        <div className="project-card">
          <h2>Expense Tracker</h2>

          <p>
            An application designed to help users track their income,
            expenses, and spending.
          </p>
        </div>

      </div>
    </div>
  );
}

export default Projects;
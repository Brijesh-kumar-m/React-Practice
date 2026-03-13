//function Welcome(props) {
function Welcome({name, course, title, RollNo}) {
  return (
    <div>
      <h>Welcome Components </h>
      {/* <h3>{props.name}</h3> */}
      {/* <h3>{props.title}</h3> */}
      <h3>Job Title:    {title}</h3>
      <h4>Name:      {name}</h4>
      <h4>Roll No:   {RollNo}</h4>
      <h4>Course:    {course}</h4>
      <p>This is our first reusable component!</p>

    </div>
  )
} 
export default Welcome
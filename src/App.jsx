import Accordian from "./assets/components/Accordian"
import ArrayListProps from "./assets/components/ArrayListProps"
import BooleanButtonDisable from "./assets/components/BooleanButtonDisable"
import Card from "./assets/components/Card"
import DisplayStudentName from "./assets/components/DisplayStudentName"
import EmployeeTable from "./assets/components/EmployeeTable"
import MyButtonFunctionProps from "./assets/components/MyButtonFunctionProps"
import ObjectEmpDetails from "./assets/components/ObjectEmpDetails"
import ObjectStudentsProps from "./assets/components/ObjectStudentsProps"
import PassingNullProps from "./assets/components/PassingNullProps"
import ProductCard from "./assets/components/ProductCard"
import ProductModal from "./assets/components/ProductModal"
import ProgressBar from "./assets/components/ProgressBar"
import StudentCard from "./assets/components/StudentCard"

function App() {
  // const employees = [
  //   {
  //     id:1,
  //     name:"Neha",
  //     designation:"Manager",
  //     salary:37000
  //   },
  //   {
  //     id:2,
  //     name:"Ananya",
  //     designation:"Developer",
  //     salary:30000
  //   },
  //   {
  //     id:3,
  //     name:"Pranali",
  //     designation:"Accountant",
  //     salary:25000
  //   },
  //   {
  //     id:4,
  //     name:"Aniket",
  //     designation:"Admin",
  //     salary:40000
  //   },

  // ]

  const studentData ={
    name: "Neha",
    rollNo: 40,
    city: "Pune",
    course: "MERN"
  }
  const studentData2 ={
    name: "Aniket",
    rollNo: 32,
    city: "Punawale",
    course: "React"
  }
const studentData3 ={
    name: "Tara",
    rollNo: 76,
    city: "Jalgoan",
    course: "Cyber Security"
  }

const employee1 ={
  name: "Aishwarya",
  id: 2436,
  designation: "Accountant",
  salary: 20000
}
const employee2 ={
  name: "Nilesh",
  id: 6745,
  designation: "Admin",
  salary: 35000
}
const employee3 ={
  name: "Sayali",
  id: 7890,
  designation: "Manager",
  salary: 50000
}


const techList = ["HTML","CSS","JAVA","Python","JAVA SCRIPT","EXPRESS JS"];
const studList = ["Neha","Ananya","Aniket","Nilesh","Sayali","Ritesh","Kavita"];


function showMessage1(){
  alert("This is React JS");
}
function showMessage2(){
  alert("This is Node JS");
}

function displayStudent(name){
  alert("Student Name: " + name);
}

  return (
    <>
    <h1>Welcome</h1>
    <hr />
    {/* <div className="container">
      <div className="row">
        <div className="col-md-4">
          <Card title="Todays Match Nz vs India" description="Cards support a wide variety of content, including images, text, list groups, links, and more. Below are examples of what’s supported."/>
        </div>
        <div className="col-md-4">
          <Card title="Todays Match Sri vs Aus" description="Cards support a wide variety of content, including images, text, list groups, links, and more. Below are examples of what’s supported."/>
        </div>
        <div className="col-md-4">
          <Card title="No Match Today" description="Cards support a wide variety of content, including images, text, list groups, links, and more. Below are examples of what’s supported."/>
        </div>
      </div>
    </div>
    <hr></hr> */}

    {/* <div className="container">
      <div className="row">
        <div className="col-md-6">
          <StudentCard name="Neha Marathe" 
          course="MERN STACK"
          duration="2hrs"
          status="Active"/> 
        </div>
        <div className="col-md-6">
          <StudentCard name="Aniket Shirke" 
          course="Data analytics"
          duration="2hrs"
          status="Active"/> 
        </div>
         <div className="col-md-6">
          <StudentCard name="Ananya Nikam" 
          course="Cyber Security"
          duration="2hrs"
          status="Active"/> 
        </div>
         <div className="col-md-6">
          <StudentCard name="Saloni Bhat" 
          course="Java Full Stack"
          duration="2hrs"
          status="Active"/> 
        </div>
      </div>
    </div>
    <hr></hr> */}

    {/* <div className="container">
      <div className="row">
        <div className="col-md-4">
          <ProductCard image="https://trinari.in/cdn/shop/files/rn-image_picker_lib_temp_63b2ac31-9f49-457c-8829-e7ec6ac0e80d.jpg?v=1717620945&width=3840"
          productName="Anarkali"
          price="5999/-"
          available="Avilable"/>
        </div>
        <div className="col-md-4">
          <ProductCard image="https://www.sootisyahi.com/cdn/shop/products/orange-infused-verde-handblock-printed-cotton-kurti-728276.jpg?v=1687835032&width=1000"
          productName="Kurti"
          price="1200/-"
          available="Avilable"/>
        </div>
        <div className="col-md-4">
          <ProductCard image="https://littleboxindia.com/cdn/shop/collections/Formal_Long_Collar_Wrap_Style_Full_Sleeve_Shirt_in_Brown_1080x_293b8a50-1ddf-4400-90fe-18df91cb0e72.webp?v=1786002948&width=500"
          productName="Top"
          price="599/-"
          available="Avilable"/>
        </div>
      </div>
    </div>
    <hr /> */}

    {/* <div className="conatainer mt-3 mb-5">
      <div className="row mt-3">
        <div className="col-md-6">
          <h1>FAQ's</h1>
          <Accordian
          id="one"
          title="Can I change my order after placing it?"
          content="Orders can be edited or canceled within 2 hours of checkout. After that, the package enters fulfillment and cannot be modified."/>
          <Accordian
          id="two"
          title="What is your return policy?"
          content="You can return any unused item in its original packaging within 30 days of delivery for a full refund. Exchanges are free."/>
          <Accordian
          id="three"
          title="How long does standard shipping take?"
          content="Standard shipping takes 3 to 5 business days. Once your order ships, you will receive an email with a tracking link to follow your delivery."/>
          <Accordian
          id="four"
          title="Do you ship internationally?"
          content="Yes, we ship to over 40 countries. International delivery typically takes 7 to 14 business days depending on customs clearance."/>
        </div>
        <div className="col-md-6">
          <h2>My Skills</h2>
          <ProgressBar 
          subject="HTML"
          percent={60}
          color="info"/>
          <ProgressBar 
          subject="CSS"
          percent={90}
          color="danger"/>
          <ProgressBar 
          subject="JAVASCRIPT"
          percent={20}
          color="info"/>
          <ProgressBar 
          subject="REACT"
          percent={80}
          color="success"/>
        </div>
      </div>
    </div> */}

    {/* <div className="container mb-5 mt-2">
      <div className="row">
        <h2>Employee Details</h2>
        <div className="col-md-12">
          <EmployeeTable employees={employees}/>
        </div>
      </div>
    </div>
    <hr /> */}


    {/* <div className="container mb-5">
      <div className="row">
        <div className="col-md-4">
          <ProductModal
          buttonName="Delete Account"
          id="deleteAccount"
          title="Confirm Account Deletion"
          body="Are you sure you want to permanently delete your account? All of your saved data, projects, and settings will be erased immediately. This action cannot be undone."
          />
        </div>
        <div className="col-md-4">
          <ProductModal
          buttonName="Close Editor"
          id="unsavedChanges"
          title="Unsaved Changes"
          body="You have unsaved edits on this page. If you leave now, your recent changes will be lost. Would you like to save your progress before exiting?"/>
        </div>
        <div className="col-md-4">
          <ProductModal
          buttonName="Subscribe Now"
          id="newsletterSignup"
          title="Join Our Weekly Newsletter"
          body="Enter your email address below to get the latest product updates, coding tutorials, and exclusive tips delivered straight to your inbox every Tuesday."/>
        </div>
      </div>
    </div> */}

    <div className="container">
      <div className="row">
        <div className="col-md-4">
          <ObjectStudentsProps student={studentData}/>
        </div>
        <div className="col-md-4">
          <ObjectStudentsProps student={studentData2}/>
        </div>
        <div className="col-md-4">
          <ObjectStudentsProps student={studentData3}/>
        </div>
      </div>
    </div>
    <hr />

    <div className="container">
      <div className="row">
        <div className="col-md-4">
          <ObjectEmpDetails employeee={employee1}/>
        </div>
        <div className="col-md-4">
          <ObjectEmpDetails employeee={employee2}/>
        </div>
        <div className="col-md-4">
          <ObjectEmpDetails employeee={employee3}/>
        </div>
      </div>
    </div>
    <hr />

      <div className="container">
        <div className="row">
          <div className="col-md-6">
            <ArrayListProps technologies={techList}/>
          </div>
          <div className="col-md-6">
            <ArrayListProps technologies={studList}/>
          </div>
        </div>
      </div>
      <hr />

      <div className="container">
        <div className="row">
          <div className="col-md-2">
            <MyButtonFunctionProps handleClick={showMessage1}/>
          </div>
          <div className="col-md-2">
            <MyButtonFunctionProps handleClick={showMessage2}/>
          </div>
          <div className="col-md-2">
            <DisplayStudentName name="Neha Marathe" showdetails={displayStudent}/>
          </div>
          <div className="col-md-2">
            <DisplayStudentName name="Aniket Shike" showdetails={displayStudent}/>
          </div>
          <div className="col-md-2">
            <BooleanButtonDisable isDisable={false}/>
          </div>
          <div className="col-md-2">
            <BooleanButtonDisable isDisable={true}/>
          </div>
          <div className="col-md-2 mb-5 mt-5">
            <PassingNullProps name="Neha"/>
          </div>
        </div>
      </div>
    </>
  )
}

export default App

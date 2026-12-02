import Card from "./assets/components/Card"
import ProductCard from "./assets/components/ProductCard"
import StudentCard from "./assets/components/StudentCard"

function App() {

  return (
    <>
    <h1>Welcome</h1>
    <div className="container">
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
    <hr></hr>

    <div className="container">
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
    <hr></hr>

    <div className="container">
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
    </>
  )
}

export default App

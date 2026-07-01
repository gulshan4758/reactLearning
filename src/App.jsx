import React from 'react'
import './App.css'
import Props from './components/01props'
const App = () => {
  return (
    <div >
      <Props user="Mritunjay" age={19} img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSTTq3MPKMKn8Gw-uCvZtwqWZu9xptQ8Je5Rf-DQb2OdA&s=10" add="I am from Deoria"/>
      <Props user="Abhay" age={21} img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSIJ4tsK-5-am7SRNPPnw4HNrBxOLFQOv0ihrH2AhNTCA&s=10 " add="I am from Lucknow"/>
      <Props user="Shivam" age={20} img src="https://img.magnific.com/free-photo/closeup-shot-beautiful-butterfly-with-interesting-textures-orange-petaled-flower_181624-7640.jpg?semt=ais_hybrid&w=740&q=80" add="I am from Kanpur"/>
      <Props user="Pankaj" age={22} img src="https://www.mcgill.ca/web-services/files/web-services/styles/hd/public/marco-xu-toupbco62lw-unsplash_cropped.jpg?itok=vnN8-uiS&timestamp=1708957693" add="I am from Delhi"/>
    </div>
    
     
    
  )} 

export default App

import React from "react";
import Card from "./Card";
import contact from "../contacts";
import Avater from "./Avater";

const App = () => {
    console.log(contact);
    return (
        <div>
            <h1 className="heading">Hello Mr Clinton</h1>
            <Avater imgURL={contact[0].imgURL} />
            <Card 
                name={contact[0].name}
                imgURL={contact[0].imgURL}
                phone={contact[0].phone}
                email={contact[0].email}
            
            />
            <Card 
                name={contact[1].name}
                imgURL={contact[1].imgURL}
                phone={contact[1].phone}
                email={contact[1].email}
            
            />
            <Card 
                name={contact[2].name}
                imgURL={contact[2].imgURL}
                phone={contact[2].phone}
                email={contact[2].email}
            
            />
            <Card 
                name={contact[3].name}
                imgURL={contact[3].imgURL}
                phone={contact[3].phone}
                email={contact[3].email}
            
            />                        
            
        </div>
    )
}

export default App;
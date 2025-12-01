const parent = React.createElement("div" ,
    {id : "parent"} , 
    React.createElement("div" ,
        {id : "child"} ,
        React.createElement("h1" , {} , "im an h1 tag" ),React.createElement("h2" , {} , "im an h2 tag")
    ),
    React.createElement("div" ,
        {id : "child2"} ,
        React.createElement("h1" , {} , "im an h1 tag" ),React.createElement("h2" , {} , "im an h2 tag")
    ),
);

// Nested create element!


const heading = React.createElement(
    "h1",
    {},
    "Hello World using React"
)   
const root = ReactDOM.createRoot(document.getElementById("root"))
 
console.log("parent");
root.render(parent);

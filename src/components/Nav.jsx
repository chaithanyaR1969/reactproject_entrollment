import React from 'react';
import{Link} from "react-router-dom";

 const Nav = () => {
    return (
    
    <div className="Nav">
        <div className="left"><h1>Logo</h1></div>
        <div className="right">
            <Link to={"/"}><h2>Home</h2></Link>
            <Link to={"/addstudent"}><h2>Add</h2></Link>
            <Link to={"/viewstudent"}><h2>View</h2></Link>
        </div>
    </div>

    )
 }
 export default Nav
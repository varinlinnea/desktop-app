import "./Navbar.css"

export function NavBar() {

    const tabs = ["Home", "ToDo", "Notes"];

    return (<div className="navBar">
        {tabs.map(tab => <p className="tab">{tab}</p>)}
    </div>);
}
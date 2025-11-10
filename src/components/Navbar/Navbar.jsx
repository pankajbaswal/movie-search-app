import './Navbar.css'
function Navbar(){
    return(
        <>
         <div className="Navbar-Wrapper">
            <div>
                Movie Adda
            </div>
            <div className="input-search-bar">
                <input type="text" placeholder="Search for movie "/>
            </div>
            <div>
                Theme
            </div>

         </div>
        </>
    )
}

export default Navbar;
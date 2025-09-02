import searchbar from './searchbar.jsx'
import location from './location.jsx'
import userprofile from './userprofile.jsx'

function Header(){
    return(
        <>
        //logo
        <searchbar/>
        <location/>
        <userprofile/>
        </>
    )
}
export default Header
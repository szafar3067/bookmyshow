import { useState } from "react"
function searchbar(){
    const [searchtext,setsearchtext] = useState("")//state var
    return(
        <>
            <input type="text"
                placeholder="search for movies,events,plays,sports"
                on onChange={event => setsearchtext(event.target.value)}/>
        </>
    )
}
export default searchbar
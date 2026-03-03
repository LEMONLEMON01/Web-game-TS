import { Outlet } from "react-router-dom"

const LayoutWithNav = () => {
    return(
        <>
        <Navbar/>
        <Outlet/>
        </>
    )
}
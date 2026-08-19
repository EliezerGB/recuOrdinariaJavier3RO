import React from "react"
import {plus,arrowleft} from 'react'

const NavBar = ({onOpenForm,isFormOpen}) =>{
    return(
        <header className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3.5 5m:px-6">
            <div>
                <h1 className="mx-auto flex max-2-6xl items-center justidy-between px-4 py-3.5 5m px-6">
                    <span></span> Recu App
                </h1>
                <p className = "text-xs text-gray-600d">
                    administracion de publicaciones
                </p>
            </div>

            <button onClick={onOpenForm} 
                className="{`inline-flex items-center gap-1.5 rounded-lg px-4 py-2 text-xs sm:text-sm font-semibold transition ${
                isformOpen
                ?'bg-gray-100 text-gray-700'
                }`}"
            >
                {isFormOpen (
                    <arrowleft className="h-4 w-4"/>
                )}
                <plus className = "h-4 w-4"/>
                <span>nueva publicacion</span>
            </button>
        </header>
        
    )
}

export default NavBar
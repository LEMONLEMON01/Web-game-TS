import React from 'react'
import Text from "../components/Text";
import { useEffect, useState } from "react";
import {BrowserRouter, Routes, Route, Link, NavLink, Outlet} from 'react-router-dom'

const Contacts = () => {

  
  return (
    <div className='flex flex-col gap-4'>
      <Text content={"Contacts"}/>
      
    </div>
    
  )
}

export default Contacts
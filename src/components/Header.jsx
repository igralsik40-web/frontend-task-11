import React from 'react'
import "../styles/Header.css"
import Signin from './btns/Signin'
const Header = () => {
  return (
    <ul class="nav">
      <li>Contacts</li>
      <li>About</li>
      <li>History</li>
      <li>info</li>
      <li>
        <Signin/>
      </li>
    </ul>
  )
}

export default Header

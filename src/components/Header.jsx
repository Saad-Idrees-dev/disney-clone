import { useState } from "react";
import logo from "./../assets/Images/logo.png"
import { HiHome,
    HiMagnifyingGlass,
    HiStar,
    HiPlayCircle,
    HiTv } from "react-icons/hi2";
import { HiPlus,HiDotsVertical } from "react-icons/hi";
import HeaderItem from "./HeaderItem";

const Header = () => {
    const [toggle,setToggle]=useState(false);
     const menu=[
        {
            name:'HOME',
            icon:HiHome
        },
        {
            name:'SEARCH',
            icon:HiMagnifyingGlass
        },
        {
            name:'WATCH LIST',
            icon:HiPlus
        },
        {
            name:'ORIGINALS',
            icon:HiStar
        },
        {
            name:'MOVIES',
            icon:HiPlayCircle
        },
        {
            name:'SERIES',
            icon:HiTv
        }
    ]
  return (
    <div className="flex items-center  justify-between p-5">
        <div className="flex gap-8 items-center">

      <img src={logo} className="w-20 md:w-28.75 object-cover"/>
      {menu.map((item)=>(
          <HeaderItem name={item.name} Icon={item.icon} />
        ))}
        </div>
        <img src="https://ps.w.org/user-avatar-reloaded/assets/icon-256x256.png?rev=2540745"
        className='w-10 rounded-full'/>
    </div>
  )
}

export default Header

import React, { useEffect, useState } from 'react'
import './Header.css'
import { FiHeart, FiSearch, FiUser, FiPlus } from 'react-icons/fi'
import { Link, useNavigate } from 'react-router-dom'
import { FiShoppingCart } from "react-icons/fi";
import { Badge, Button } from '@mui/material';
import { getLikedProducts, LIKES_UPDATED_EVENT } from './likesUtils';

const Header = () => {
  const [showSearch, setShowSearch] = useState(false);
  const [searchText, setSearchText] = useState("");
  const [likeCount, setLikeCount] = useState(() => getLikedProducts().length);
  const navigate = useNavigate();

  useEffect(() => {
    const syncLikeCount = () => setLikeCount(getLikedProducts().length);
    window.addEventListener(LIKES_UPDATED_EVENT, syncLikeCount);
    window.addEventListener("storage", syncLikeCount);
    return () => {
      window.removeEventListener(LIKES_UPDATED_EVENT, syncLikeCount);
      window.removeEventListener("storage", syncLikeCount);
    };
  }, []);

  const handleToggleSearch = () => {
    if (showSearch && searchText.trim() !== "") {
      navigate(`/shop?search=${encodeURIComponent(searchText.trim())}`);
    } else {
      setShowSearch(!showSearch);
    }
  };

  const handleKeyDown = (e) => {
    if (e.key === "Enter" && searchText.trim() !== "") {
      navigate(`/shop?search=${encodeURIComponent(searchText.trim())}`);
    }
  };

  return (
    <>
      <div className='scroll-container'>
        <span className='scroll-text'>Free Shipping Available</span>
      </div>

      <div className='header-container'>
        <div>
          <img 
            height={'70px'} 
            src='https://cdn.cartpe.in/images/store_logo_sm/69906fd20664a.jpeg' 
            alt='logo' 
          />
        </div>

        <div className='manu'>
          <Link to='/home' ><Button style={{ color: 'white' }}>Home</Button></Link>
          <Link to='/shop' ><Button style={{ color: 'white' }}>Shop</Button></Link>
          <Link to='/cato' ><Button style={{ color: 'white' }}>Category</Button></Link>
        </div>

        <div className='icon' style={{ display: 'flex', alignItems: 'center', gap: '15px' }}>
          {showSearch && (
            <input
              type="text"
              placeholder="Search products..."
              value={searchText}
              onChange={(e) => setSearchText(e.target.value)}
              onKeyDown={handleKeyDown}
              autoFocus
              style={{ padding: "4px 8px", borderRadius: "5px", border: "none" }}
            />
          )}
          <FiSearch onClick={handleToggleSearch} color='white' size={22} style={{ cursor: 'pointer' }} />
          <Link to='/login' style={{ color: 'white', display: 'flex', alignItems: 'center' }}>
            <FiUser color='white' size={22} style={{ cursor: 'pointer' }} />
          </Link>
          <Link to='/likes' aria-label='Liked products' style={{ color: 'white', display: 'flex', alignItems: 'center' }}>
            <Badge badgeContent={likeCount} color='error'>
              <FiHeart color='white' size={22} style={{ cursor: 'pointer' }} />
            </Badge>
          </Link>
          <Link to='/addPro' style={{ color: 'white', display: 'flex', alignItems: 'center' }}>
            <FiPlus size={22} />
          </Link>
          <Link style={{color:'white'}}to="/cart">
             <FiShoppingCart size={25} />
          </Link>

        </div>
      </div>
    </>
  )
}

export default Header

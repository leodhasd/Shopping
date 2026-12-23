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

/**
 * Site footer with quick navigation, category links, and store info.
 */
export const Footer = () => {
  return (
    <footer className='footer-container'>
      <div className='footer-content'>
        <div className='footer-section'>
          <img
            height={'55px'}
            src='https://cdn.cartpe.in/images/store_logo_sm/69906fd20664a.jpeg'
            alt='store logo'
          />
          <p className='footer-tagline'>
            Your one-stop online store for Electronics, Fashion, and Home &amp; Kitchen essentials.
          </p>
        </div>

        <div className='footer-section'>
          <h4>Quick Links</h4>
          <ul className='footer-links'>
            <li><Link to='/home'>Home</Link></li>
            <li><Link to='/shop'>Shop</Link></li>
            <li><Link to='/cato'>Category</Link></li>
            <li><Link to='/likes'>Liked Products</Link></li>
            <li><Link to='/cart'>Cart</Link></li>
          </ul>
        </div>

        <div className='footer-section'>
          <h4>Categories</h4>
          <ul className='footer-links'>
            <li><Link to='/shop?category=Electronics'>Electronics</Link></li>
            <li><Link to='/shop?category=Fashion'>Fashion</Link></li>
            <li><Link to='/shop?category=Home%20%26%20Kitchen'>Home &amp; Kitchen</Link></li>
          </ul>
        </div>

        <div className='footer-section'>
          <h4>Customer Care</h4>
          <p className='footer-info'>Free Shipping Available</p>
          <p className='footer-info'>Support: support@shoppingstore.com</p>
        </div>
      </div>

      <div className='footer-bottom'>
        <p>© {new Date().getFullYear()} Shopping Store. All rights reserved.</p>
      </div>
    </footer>
  )
}

export default Header

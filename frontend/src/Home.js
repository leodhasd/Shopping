
import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import axios from "axios";
import { CardMedia, Typography, Box, IconButton } from "@mui/material";
import { FiHeart } from "react-icons/fi";
import {
    getLikedProducts,
    isProductLiked,
    LIKES_UPDATED_EVENT,
    toggleLikedProduct
} from "./likesUtils";

const Home = () => {
    const [count, setCount] = useState([]);
    const [likedItems, setLikedItems] = useState(() => getLikedProducts());

    useEffect(() => {
        axios.get('http://localhost:5000/add')
            .then((res) => {
                setCount(res.data);
            })
            .catch((err) => {
                console.log(err);
            });
    }, []);

    useEffect(() => {
        const syncLikes = () => setLikedItems(getLikedProducts());
        window.addEventListener(LIKES_UPDATED_EVENT, syncLikes);
        window.addEventListener("storage", syncLikes);
        return () => {
            window.removeEventListener(LIKES_UPDATED_EVENT, syncLikes);
            window.removeEventListener("storage", syncLikes);
        };
    }, []);

    return (
        <>
            <Box
                sx={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(4, 1fr)',
                    gap: 3,
                    marginTop: 3,
                    padding: 2
                }}
            >

                {count.map((item) => {
                    const liked = isProductLiked(likedItems, item._id);

                    return (
                    <Box
                        key={item._id}
                        sx={{
                            position: 'relative',
                            textAlign: 'center',
                            padding: 2
                        }}
                    >
                        <IconButton
                            aria-label={liked ? `Unlike ${item.productname}` : `Like ${item.productname}`}
                            onClick={() => setLikedItems(toggleLikedProduct(item))}
                            sx={{
                                position: 'absolute',
                                top: 8,
                                right: 8,
                                zIndex: 1,
                                backgroundColor: 'rgba(255, 255, 255, 0.9)',
                                '&:hover': { backgroundColor: '#fff' }
                            }}
                        >
                            <FiHeart
                                size={18}
                                color={liked ? '#e53935' : '#555'}
                                fill={liked ? '#e53935' : 'none'}
                            />
                        </IconButton>

                        <Link to='/Shop'>
                            <CardMedia
                                component="img"
                                height="160"
                                image={item.image}
                                alt={item.productname}
                                sx={{
                                    objectFit: 'contain',
                                    backgroundColor: '#ffffffff'
                                }}
                            />

                            <Typography
                                variant="subtitle1"
                                sx={{ fontWeight: 700, mt: 1 }}
                            >
                                {item.productname}
                            </Typography>
                        </Link>

                    </Box>
                    );
                })}

            </Box>
        </>
    );
};

export default Home;

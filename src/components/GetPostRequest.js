import axios from 'axios';
import React, { useEffect, useRef, useState } from 'react';
// import secureLocalStorage from 'react-secure-storage';
import dayjs from 'dayjs';
import relativeTime from 'dayjs/plugin/relativeTime';
import { useAuthContext } from '../context/authContext';
import Skeleton from 'react-loading-skeleton';
import EmojiPicker from 'emoji-picker-react';
import { toast } from 'react-toastify';

dayjs.extend(relativeTime);

const GetPostRequest = ({ groupId, posts, onPostCreated }) => {
    const { getAuth } = useAuthContext();
    const user = getAuth();
    const [getPostRe, setGetPostRe] = useState([]);
    const [loading, setLoading] = useState(true);
    const group = groupId;

    const emojiRef = useRef(null);

    useEffect(() => {
        const handleClickOutside = (event) => {
            if (emojiRef.current && !emojiRef.current.contains(event.target)) {
                setShowEmojiPicker(false);
            }
        };

        document.addEventListener('mousedown', handleClickOutside);
        return () => {
            document.removeEventListener('mousedown', handleClickOutside);
        };
    }, []);

    useEffect(() => {
        if (Array.isArray(posts)) {
            const prepared = posts.map(post => {
                const likesArray = post.likes || [];
                return {
                    ...post,
                    likes: likesArray,
                    is_liked: likesArray.some(like => like.user_id === user.id),
                    like_count: likesArray.length
                };
            });
            setGetPostRe(prepared);
            setLoading(false);
        }
    }, [posts]);

    const likeRequest = async (postId) => {
        setGetPostRe(prevPosts =>
            prevPosts.map(post => {
                if (post.post_data.id === postId && !post.is_liked) {
                    const newLike = {
                        id: 'temp-id-' + Date.now(),
                        user_id: user.id
                    };
                    return {
                        ...post,
                        is_liked: true,
                        like_count: post.like_count + 1,
                        likes: [...post.likes, newLike]
                    };
                }
                return post;
            })
        );
        try {
            const res = await axios.post(`${process.env.REACT_APP_API_URL}like-request`, {
                post_id: postId,
                user_id: user.id
            });
            const newLikeId = res.data?.like_id;
            if (newLikeId) {
                setGetPostRe(prevPosts =>
                    prevPosts.map(post => {
                        if (post.post_data.id === postId) {
                            return {
                                ...post,
                                likes: post.likes.map(like =>
                                    like.user_id === user.id ? { ...like, id: newLikeId } : like
                                )
                            };
                        }
                        return post;
                    })
                );
            }
        } catch (error) {
            console.error('Like request failed:', error);
        }
    };

    const disLikeRequest = async (postId) => {
        const post = getPostRe.find(p => p.post_data.id === postId);
        const userLike = post?.likes?.find(like => like.user_id === user.id);
        const likeId = userLike?.id;
        if (!likeId) {
            console.warn('Like ID not found. Refreshing posts to stay in sync.');
            // getPostReq();
            return;
        }
        setGetPostRe(prevPosts =>
            prevPosts.map(post =>
                post.post_data.id === postId
                    ? {
                        ...post,
                        is_liked: false,
                        like_count: post.like_count - 1,
                        likes: post.likes.filter(like => like.user_id !== user.id)
                    }
                    : post
            )
        );
        try {
            await axios.post(`${process.env.REACT_APP_API_URL}dislike-request`, {
                post_id: postId,
                user_id: user.id,
                id: likeId
            });
        } catch (error) {
            console.error('Dislike request failed:', error);
        }
    };

    const [activeCommentPostId, setActiveCommentPostId] = useState(null);
    const [commentText, setCommentText] = useState('');
    const [showEmojiPicker, setShowEmojiPicker] = useState(false);
    const [isPosting, setIsPosting] = useState(false);

    const handlePostComment = async (postId) => {
        if (!commentText.trim()) return;
        setIsPosting(true);
        try {
            const res = await axios.post(`${process.env.REACT_APP_API_URL}comment-request`, {
                post_id: postId,
                user_id: user.id,
                comment_id: null,
                type: 1,
                message: commentText,
            });

            const newComment = res.data?.data;
            if (newComment) {
                setGetPostRe(prevPosts =>
                    prevPosts.map(post =>
                        post.post_data.id === postId
                            ? {
                                ...post,
                                post_data: {
                                    ...post.post_data,
                                    comments: [...post.post_data.comments, newComment]
                                }
                            }
                            : post
                    )
                );
            }
            setCommentText('');
            setShowEmojiPicker(false);
            setActiveCommentPostId(null);
        } catch (error) {
            console.error('Failed to post comment:', error);
        } finally {
            setIsPosting(false);
        }
    };


    const [showShareModal, setShowShareModal] = useState(false);
    const [shareTitle, setShareTitle] = useState('');
    // const [shareDetails, setShareDetails] = useState('');
    const [sharePostId, setSharePostId] = useState(null);

    const handleShare = async (postId) => {
        try {
            setLoading(true);
            const formData = new FormData();
            formData.append('user_id', user.id);
            formData.append('group_id', group);
            formData.append('type', '2');
            formData.append('title', shareTitle);
            // formData.append('details', shareDetails);
            formData.append('post_id', postId);
            const res = await axios.post(`${process.env.REACT_APP_API_URL}post-request`, formData);
            if (res.data.code === 200 && res.data.status === true) {
                toast.success('Post Shared!');
                setShareTitle('');
                // setShareDetails('');
                if (onPostCreated) {
                    onPostCreated();
                }
            } else {
                toast.error('Sharing Failed');
            }
        } catch (err) {
            console.log('Error sharing post', err);
            toast.error('Error while sharing post');
        } finally {
            setLoading(false);
        }
    };


    const renderMedia = (filePath) => {
        const ext = filePath?.split('.').pop()?.toLowerCase();
        if (['mp4', 'mov', 'webm'].includes(ext)) {
            return <video src={filePath} controls />;
        } else {
            return <img src={filePath} alt="Post Media" />;
        }
    };

    return (
        <>
            {loading ? (
                Array.from({ length: 3 }).map((_, i) => (
                    <div className="community-post" key={i}>
                        <div className="post-top">
                            <Skeleton circle width={50} height={50} />
                            <div className="user-info" style={{ marginLeft: '10px' }}>
                                <Skeleton width={120} height={12} />
                                <Skeleton width={100} height={10} />
                            </div>
                        </div>
                        <div className="post-text"><Skeleton count={2} /></div>
                        <div className="post-media"><Skeleton height={300} /></div>
                        <ul className='post_actions_wrpr'>
                            <Skeleton width={100} height={20} />
                        </ul>
                    </div>
                ))
            ) : (
                getPostRe.map((item) => (
                    <div className="community-post" key={item.post_data.id}>
                        <div className="post-top">
                            <img
                                src={`${process.env.REACT_APP_SITE_URL}${item.group_data.profile_picture}`}
                                className="user-avatar"
                                alt="User"
                            />
                            <div className="user-info">
                                <span>
                                    {item.group_data.name} ·{' '}
                                    <span>{dayjs(item.post_data.created_at).fromNow()}</span>
                                </span>
                                {/* <h5>{item.user_data.first_name} {item.user_data.last_name}</h5> */}
                                <h5>
                                    {item.post_data.type === 2 && item.shared ? (
                                        <>
                                            {item.user_data.first_name} {item.user_data.last_name} <span>shared{' '}</span>
                                            {item.shared.user.first_name} {item.shared.user.last_name}'s <span> post</span>
                                        </>
                                    ) : (
                                        <>
                                            {item.user_data.first_name} {item.user_data.last_name}
                                        </>
                                    )}
                                </h5>
                                {item.user_data.photo === null ? (
                                    <span className="prof_sml">
                                        {item.user_data.first_name[0]}{item.user_data.last_name[0]}
                                    </span>
                                ) : (
                                    <img
                                        src={`https://samerchoucairconsulting.net/backend/${item.user_data.photo}`}
                                        className="prof_sml"
                                        alt="User Profile"
                                    />
                                )}
                            </div>
                        </div>
                        <div className="post-text">{item.post_data.title}</div>
                        {item.post_data.type === 2 && item.shared && (
                            <div className="shared-post-box">
                                <div className="post-text">
                                    {item.shared.title || item.post_data?.title}
                                </div>
                                {(() => {
                                    const filePath = item.shared.file || item.post_data?.file;
                                    return filePath ? (
                                        <div className="post-media">
                                            {renderMedia(`https://samerchoucairconsulting.net/backend/${filePath}`)}
                                        </div>
                                    ) : null;
                                })()}
                            </div>
                        )}
                        {item.post_data.type !== 2 && item.post_data.file && (() => {
                            const filePath = item.post_data.file;
                            return filePath ? (
                                <div className="post-media">
                                    {renderMedia(`https://samerchoucairconsulting.net/backend/${filePath}`)}
                                </div>
                            ) : null;
                        })()}
                        <ul className="post_actions_wrpr">
                            <li
                                onClick={() => {
                                    if (item.is_liked) {
                                        disLikeRequest(item.post_data.id);
                                    } else {
                                        likeRequest(item.post_data.id);
                                    }
                                }}
                            >
                                {item.is_liked ? (
                                    <i className="fa-solid fa-heart liked-heart"></i>
                                ) : (
                                    <i className="fa-regular fa-heart"></i>
                                )}
                                <span className="like-count">{item.like_count}</span>
                            </li>
                            <li onClick={() => setActiveCommentPostId(item.post_data.id)}>
                                <i className="fa-regular fa-comment"></i>
                                <span className="like-count">{item.post_data.comments.length}</span>
                            </li>
                            <li onClick={() => {
                                setSharePostId(item.post_data.id);
                                setShowShareModal(true);
                            }}>
                                <i className="fa-solid fa-share"></i> <span>Share</span>
                            </li>

                        </ul>
                        {
                            item.post_data.comments.length > 0 ? (

                                <div className='comment_box_main'>
                                    {
                                        item.post_data.comments.map((item) => {
                                            return <div className='comment_box_wrp'>
                                                <ul>
                                                    <li>
                                                        {
                                                            item.user.photo === null ? <span className='profile_img'>{item.user.first_name[0]}{item.user.last_name[0]}</span> : <img src={`https://samerchoucairconsulting.net/backend/${item.user.photo}`} alt='img' />
                                                        }
                                                        {item.user.first_name} {item.user.last_name} </li>
                                                    <li className='create_date'>{dayjs(item.created_at).fromNow()}</li>
                                                </ul>
                                                <p>{item.message}</p>
                                            </div>
                                        })
                                    }
                                </div>
                            ) : (
                                false
                            )
                        }
                        {activeCommentPostId === item.post_data.id && (
                            <div className="comment-box">
                                <div className="comment-input-row">
                                    <input
                                        type="text"
                                        value={commentText}
                                        onChange={(e) => setCommentText(e.target.value)}
                                        placeholder="Write a comment..."
                                    />
                                    <button type="button" className='emoji_btn' onClick={() => setShowEmojiPicker(!showEmojiPicker)}>😊</button>
                                </div>
                                {showEmojiPicker && (
                                    <div ref={emojiRef} className="emoji-picker">
                                        <EmojiPicker
                                            onEmojiClick={(emojiData) =>
                                                setCommentText((prev) => prev + emojiData.emoji)
                                            }
                                        />
                                    </div>
                                )}
                                <div className="comment-actions">
                                    <button className='com_post_btn' onClick={() => handlePostComment(item.post_data.id)} disabled={isPosting}>
                                        {isPosting ? 'Posting...' : 'Post'}
                                    </button>
                                    <button className='cancel_btn'
                                        onClick={() => {
                                            setCommentText('');
                                            setShowEmojiPicker(false);
                                            setActiveCommentPostId(null);
                                        }}
                                        disabled={isPosting}
                                    >
                                        Cancel
                                    </button>
                                </div>
                            </div>
                        )}
                        {showShareModal && (
                            <div className="share-modal-overlay">
                                <div className="share-modal">
                                    <h3>Share this post</h3>
                                    <textarea
                                        placeholder="Write something about this post..."
                                        value={shareTitle}
                                        onChange={(e) => setShareTitle(e.target.value)}
                                    ></textarea>
                                    <button className='submit-btn'
                                        onClick={() => {
                                            handleShare(sharePostId);
                                            setShowShareModal(false);
                                        }}
                                    >
                                        Share Post
                                    </button>
                                    <button
                                        className="cancel-btn"
                                        onClick={() => {
                                            setShowShareModal(false);
                                            setShareTitle('');
                                            // setShareDetails('');
                                        }}
                                    >
                                        X
                                    </button>
                                </div>
                            </div>
                        )}
                    </div>
                ))
            )}
        </>
    );
};

export default GetPostRequest;

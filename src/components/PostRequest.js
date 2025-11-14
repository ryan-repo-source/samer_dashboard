import React, { useState } from 'react';
import EmojiPicker from 'emoji-picker-react';
import axios from 'axios';
import secureLocalStorage from 'react-secure-storage';
import { toast, ToastContainer } from 'react-toastify';
import { useAuthContext } from '../context/authContext';

const PostRequest = ({ groupId, onPostCreated }) => {
    const { getAuth } = useAuthContext();
    const user = getAuth();
    const user_id = user?.id;
    const group_id = groupId;

    const [postText, setPostText] = useState('');
    const [showModal, setShowModal] = useState(false);
    const [activeType, setActiveType] = useState('');
    const [preview, setPreview] = useState(null);
    const [file, setFile] = useState(null);
    const [showEmojiPicker, setShowEmojiPicker] = useState(false);
    const [loading, setLoading] = useState(false);
    const [errors, setErrors] = useState({});

    const handlePost = async () => {
        if (!postText.trim()) return toast.error("Type something first!");
        try {
            setLoading(true);
            const formData = new FormData();
            formData.append('user_id', user_id);
            formData.append('group_id', group_id);
            formData.append('type', '1');
            formData.append('title', postText);
            formData.append('details', '');
            const res = await axios.post(`${process.env.REACT_APP_API_URL}post-request`, formData);
            if (res.data.code === 200 && res.data.status === true) {
                toast.success('Post Submitted!')
                setPostText('');
                if (onPostCreated) {
                    onPostCreated();
                }
            } else {
                toast.error('Post Submiting Failed')
            }
        } catch (err) {
            console.log('Error submitting post', err)
        } finally {
            setLoading(false);
        }
    };
    const handleIconClick = (type) => {
        setActiveType(type);
        setShowModal(true);
    };
    const handleFileChange = (e) => {
        const f = e.target.files[0];
        if (f) {
            setFile(f);
            setPreview(URL.createObjectURL(f));
            setErrors({});
        }
    };
    const handleSubmitModal = async () => {
        if (!file) return setErrors({ file: 'File is required' });
        try {
            setLoading(true);
            const formData = new FormData();
            formData.append('user_id', user_id);
            formData.append('group_id', group_id);
            formData.append('type', '1');
            formData.append('title', postText);
            formData.append('details', '');
            formData.append('file', file);
            const res = await axios.post(`${process.env.REACT_APP_API_URL}post-request`, formData);
            if (res.data.code === 200 && res.data.status === true) {
                toast.success('Post Submitted with file!');
                resetAll();
                if (onPostCreated) {
                    onPostCreated();
                }
            } else {
                toast.error('Post Submiting Failed')
            }
        } catch (error) {
            console.log('Error submitting post', error)
        } finally {
            setLoading(false);
        }
    };
    const onEmojiClick = (emojiData) => {
        setPostText((prev) => prev + emojiData.emoji);
        setShowEmojiPicker(false);
    };
    const resetAll = () => {
        setShowModal(false);
        setActiveType('');
        setFile(null);
        setPreview(null);
        setPostText('');
        setErrors({});
        setShowEmojiPicker(false);
    };

    return (
        <div className="group-post-info">
            <div className="main-post-box">
                <input
                    type="text"
                    placeholder="What's on your mind?"
                    value={postText}
                    onChange={(e) => setPostText(e.target.value)}
                />
                {showEmojiPicker && (
                    <div className="emoji-popup">
                        <EmojiPicker onEmojiClick={onEmojiClick} />
                    </div>
                )}
                <button className="post_btn" onClick={handlePost} disabled={loading}>
                    {loading ? "Posting..." : "Post"}
                </button>
            </div>

            <ul className="post-icon">
                <li><button onClick={() => handleIconClick('image')}><i className="far fa-images" /> Image</button></li>
                <li><button onClick={() => handleIconClick('video')}><i className="far fa-film" /> Video</button></li>
                {/* <li><button><i className="far fa-bookmark" /> Poll</button></li> */}
                <li><button onClick={() => setShowEmojiPicker(!showEmojiPicker)}><i className="far fa-surprise" /> Feelings</button></li>
            </ul>
            {showModal && (
                <div className="modal-overlay">
                    <div className="modal-box">
                        <button className="modal-close" onClick={resetAll}>&times;</button>
                        <h2>Create {activeType} Post</h2>
                        <textarea placeholder="Write something..." value={postText} onChange={(e) => setPostText(e.target.value)} className="modal-textarea" />
                        <div className="upload-box" onClick={() => document.getElementById('fileInput').click()}>
                            {!preview ? (
                                <p>Click to upload your {activeType}</p>
                            ) : activeType === 'image' ? (
                                <img src={preview} alt="Preview" />
                            ) : (
                                <video src={preview} controls />
                            )}
                        </div>
                        <input type="file" id="fileInput" style={{ display: 'none' }}
                            accept={activeType === 'image' ? 'image/*' : 'video/*'}
                            onChange={handleFileChange} />
                        {errors.file && <p className="error">{errors.file}</p>}
                        <button className="submit-btn" onClick={handleSubmitModal} disabled={loading}>
                            {loading ? 'Uploading...' : 'Submit Post'}
                        </button>
                    </div>
                </div>
            )}
        </div>
    );
};

export default PostRequest;

import React, { useEffect, useState } from 'react';
import { useAuthContext } from '../context/authContext';
import Skeleton from 'react-loading-skeleton';
import EmojiPicker from 'emoji-picker-react';
import Loader from '../components/Loader';
import { useChatContext } from '../context/chatContext';
import secureLocalStorage from 'react-secure-storage';

const Chat = () => {
    const params = new URLSearchParams(window.location.search);
    const type = params.get("type");
    const user_id = params.get("user_id");
    const group_id = params.get("group_id");

    const { getAuth } = useAuthContext();
    const user = getAuth();
    const userId = user?.id;

    const {
        communityListingChat,
        selectedRoom,
        handleOpenRoom,
        loadingUsers,
        filteredUserListing,
        selectedUser,
        handleUserRoom,
        selectedCommunity,
        loadingMessages,
        messages,
        messageEndRef,
        messageInput,
        setMessageInput,
        sendMessage,
        setShowEmojiPicker,
        emojiRef,
        showEmojiPicker,
        setSelectedRoom,
        setMessages,
        setSelectedCommunity,
        handleScroll,
        chatContainerRef,
        navigate
    } = useChatContext();


    useEffect(() => {
        if (communityListingChat?.length && filteredUserListing?.length) {
            if (type == "user") {
                const usr = filteredUserListing.find((u) => {
                    return u.user.id == user_id;
                })
                handleUserRoom(user_id, usr.user, group_id);
            } else if (type == "group") {
                const com = communityListingChat.find((c) => {
                    return c.community.id == group_id;
                })
                handleOpenRoom(group_id, com)
            } else {
                return;
            }
        }
    }, [type, user_id, group_id])


    const [searchTerm, setSearchTerm] = useState('');
    const [activeCommunityId, setActiveCommunityId] = useState(selectedRoom?.grp_id || group_id || null);

    const filteredCommunityListing = communityListingChat?.filter(com =>
        com.community.name.toLowerCase().includes(searchTerm.toLowerCase())
    );

    const filteredUserListingg = filteredUserListing?.filter(userItem =>
        `${userItem.user.first_name} ${userItem.user.last_name}`.toLowerCase().includes(searchTerm.toLowerCase())
    );

    const goBackToCommunities = () => {
        setActiveCommunityId(null);
        setSelectedRoom(null);
        setMessages([]);
        setSelectedCommunity(null);
        secureLocalStorage.removeItem('last_group_id');
        navigate(`/dashboard/chat`);
    };

    const backToCommunity = () => {
        setActiveCommunityId(activeCommunityId);
        handleOpenRoom(activeCommunityId, selectedCommunity)
    }

    const timeAgo = (dateString) => {
        const now = new Date();
        const past = new Date(dateString);
        const diff = Math.floor((now - past) / 1000);

        if (diff < 60) return `${diff} sec ago`;
        if (diff < 3600) return `${Math.floor(diff / 60)} min ago`;
        if (diff < 86400) return `${Math.floor(diff / 3600)} hrs ago`;
        if (diff < 2592000) return `${Math.floor(diff / 86400)} days ago`;
        return past.toLocaleDateString();
    };

    return (
        <div className="dashboar_page-content chat-room-page">
            <h2>Chat Room</h2>
            <div className="community-main-all">
                <div className="row">
                    <div className="col-lg-3">
                        <div className="chat-all-main">
                            <div className="all-masseage">
                                <div className="serach-bar">
                                    <input
                                        type="search"
                                        placeholder="Search........."
                                        value={searchTerm}
                                        onChange={(e) => setSearchTerm(e.target.value)}
                                    />
                                    <i className="fa fa-search" aria-hidden="true" />
                                </div>
                                {
                                    activeCommunityId !== null ? <button className="back_btn" onClick={() => goBackToCommunities()}>
                                        Back to All Communities
                                    </button> : false
                                }
                            </div>

                            <div className="chat_list_wrpr">
                                {communityListingChat === null ? (
                                    <div className="p-3">
                                        <Skeleton height={30} count={2} style={{ marginBottom: '10px' }} />
                                    </div>
                                ) : activeCommunityId === null ? (
                                    <div className="chat-list">
                                        {filteredCommunityListing.map((com_list, index) => (
                                            <div
                                                className={`chat-item ${selectedRoom?.grp_id === com_list.community.id && selectedRoom?.type === 1 ? 'active' : ''}`}
                                                key={index}
                                                onClick={() => {
                                                    handleOpenRoom(com_list.community.id, com_list.community);
                                                    setActiveCommunityId(com_list.community.id);
                                                }}
                                            >
                                                <div>
                                                    <ul>
                                                        <li>
                                                            <img src={`${process.env.REACT_APP_SITE_URL}${com_list.community.profile_picture}`} alt="" />
                                                        </li>
                                                        <li>
                                                            <span>community</span>
                                                            <h5>{com_list.community.name}</h5>
                                                        </li>
                                                    </ul>
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                ) : (
                                    <div>
                                        {communityListingChat
                                            .filter(com => com.community.id == activeCommunityId)
                                            .map((com_list, index) => (
                                                <div className="chat-item active" key={index}>
                                                    <div>
                                                        <ul>
                                                            <li>
                                                                <img src={`${process.env.REACT_APP_SITE_URL}${com_list.community.profile_picture}`} alt="" />
                                                            </li>
                                                            <li>
                                                                <span>community</span>
                                                                <h5>{com_list.community.name}</h5>
                                                            </li>
                                                        </ul>
                                                    </div>
                                                </div>
                                            ))}
                                        {loadingUsers ? (
                                            <div className="p-3">
                                                <Skeleton height={30} count={3} style={{ marginBottom: '10px' }} />
                                            </div>
                                        ) : (
                                            <div className="chat-list">
                                                {filteredUserListingg
                                                    ?.sort((a, b) => new Date(b.last_time) - new Date(a.last_time))
                                                    .map((user_list, index) => {
                                                        const { user, last_message, last_time, unread_count } = user_list;
                                                        const isSelected = selectedUser?.id === user.id && selectedRoom?.type === 2;
                                                        return (
                                                            <div
                                                                className={`chat-item ${isSelected ? 'active' : ''}`}
                                                                key={index}
                                                                onClick={() => handleUserRoom(user.id, user, group_id)}>
                                                                <div>
                                                                    <ul>
                                                                        <li>
                                                                            {user.photo === null ? (
                                                                                <span className='profile_img'>
                                                                                    {user.first_name[0]}{user.last_name[0]}
                                                                                </span>
                                                                            ) : (
                                                                                <img src={`https://samerchoucairconsulting.net/backend/${user.photo}`} alt="" />
                                                                            )}
                                                                        </li>
                                                                        <li>
                                                                            <span>user</span>
                                                                            <h5>{user.first_name} {user.last_name}</h5>
                                                                            {!isSelected && last_message && unread_count > 0 && (
                                                                                <>
                                                                                    {unread_count > 0 && (
                                                                                        <span className='unread_msg'>{unread_count}</span>
                                                                                    )}
                                                                                    <p style={{ display: 'flex', justifyContent: 'space-between' }}>
                                                                                        <span style={{ color: '#00960d' }}>{last_message}</span>
                                                                                        <small style={{ color: '#888' }}>{timeAgo(last_time)}</small>
                                                                                    </p>
                                                                                </>
                                                                            )}
                                                                        </li>
                                                                    </ul>
                                                                </div>
                                                            </div>
                                                        );
                                                    })}
                                            </div>
                                        )}
                                    </div>
                                )}
                            </div>
                        </div>
                    </div>
                    <div className="col-lg-9">
                        <div className="chat-messsage-main">
                            <div className="chat-header p-3 border-bottom text-white d-flex justify-content-between">
                                {
                                    selectedRoom?.type === 2 ? (
                                        <ul>
                                            <li>
                                                {selectedUser?.photo ? (
                                                    <img src={`https://samerchoucairconsulting.net/backend/${selectedUser.photo}`} alt="User" />
                                                ) : (
                                                    <span className='profile_img'> {selectedUser.first_name[0]}{selectedUser.last_name[0]}</span>
                                                )}
                                            </li>
                                            <li>
                                                <span>user</span>
                                                <h5>{selectedUser?.first_name} {selectedUser?.last_name}</h5>
                                            </li>
                                        </ul>
                                    ) : (
                                        <>
                                            {
                                                activeCommunityId === null ? <ul>
                                                    <li><i className="fa-solid fa-users"></i></li>
                                                    <li>
                                                        <span>community</span>
                                                        <h5>Please select a room to start chatting</h5>
                                                    </li>
                                                </ul> : communityListingChat.filter(com => com.community.id == activeCommunityId).map((com_list) => {
                                                    return <ul>
                                                        <li>
                                                            <img src={`${process.env.REACT_APP_SITE_URL}${com_list?.community.profile_picture}`} alt="Group" />
                                                        </li>
                                                        <li>
                                                            <span>community</span>
                                                            <h5>{com_list?.community.name}</h5>
                                                        </li>
                                                    </ul>
                                                })
                                            }
                                        </>
                                    )
                                }
                                {
                                    selectedRoom?.type === 2 ? <button className="back_btn w-auto mt-0" onClick={() => backToCommunity()}>
                                        Back to Community
                                    </button> : false
                                }
                            </div>
                            <div className="chat-messages">
                                <div className='chat_box_wrpr' ref={chatContainerRef} onScroll={handleScroll}>
                                    {loadingMessages ? (
                                        <div className="text-center p-4">
                                            <Loader />
                                        </div>
                                    ) : (
                                        messages.map((msg, idx) => {
                                            const isMe = msg.sender_id === userId;
                                            return (
                                                <div className={`group-profile ${isMe ? 'group-profile-right' : ''} fade-in`} key={idx}>
                                                    {!isMe && msg.user && (
                                                        <div className='msg_bx'>
                                                            <span>{msg.user.first_name} {msg.user.last_name}</span>
                                                            {
                                                                msg.user.photo === "https://samerchoucairconsulting.net/backend/" || msg.user.photo === null
                                                                    ? <span className='profile_img'> {msg.user.first_name[0]}{msg.user.last_name[0]}</span>
                                                                    : <img src={`https://samerchoucairconsulting.net/backend/${msg.user.photo}`} alt="" />
                                                            }
                                                        </div>
                                                    )}
                                                    <div className="chat-small">
                                                        <p>{msg.message}</p>
                                                        <div className="message-view">
                                                            <small>{new Date(msg.created_at).toLocaleTimeString()}</small>
                                                        </div>
                                                    </div>
                                                    {isMe && (
                                                        user.photo === "https://samerchoucairconsulting.net/backend/" || !user.photo
                                                            ? <span className='profile_img'>{user.fname[0]}{user.lname[0]}</span>
                                                            : <img src={`${user.photo}`} className="csp-1" alt="" />
                                                    )}
                                                </div>
                                            );
                                        })
                                    )}
                                    <div ref={messageEndRef}></div>
                                </div>
                                {selectedRoom && (
                                    <div className="send-message-box position-relative">
                                        <div className="attect-in">
                                            <input
                                                type="text"
                                                placeholder="Type your message..."
                                                value={messageInput}
                                                onChange={(e) => setMessageInput(e.target.value)}
                                                onKeyDown={(e) => e.key === 'Enter' && sendMessage()}
                                            />
                                        </div>
                                        <div className="attect-icon">
                                            <i
                                                className="far fa-smile"
                                                style={{ cursor: 'pointer' }}
                                                onClick={() => setShowEmojiPicker(prev => !prev)}
                                            />
                                            <button type="submit" onClick={sendMessage}>
                                                <i className="fas fa-paper-plane" />
                                            </button>
                                        </div>
                                        {showEmojiPicker && (
                                            <div
                                                className="emoji-picker-box position-absolute"
                                                style={{ bottom: '60px', right: '0', zIndex: 1000 }}
                                                ref={emojiRef}
                                            >
                                                <EmojiPicker
                                                    onEmojiClick={(emojiData) => {
                                                        setMessageInput(prev => prev + emojiData.emoji);
                                                        setShowEmojiPicker(false);
                                                    }}
                                                />
                                            </div>
                                        )}
                                    </div>
                                )}
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div >
    );
};

export default Chat;

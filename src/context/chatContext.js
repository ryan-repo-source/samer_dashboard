import { createContext, useContext, useState, useRef, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import axios from 'axios';
import secureLocalStorage from 'react-secure-storage';

const ChatContext = createContext();

export const ChatProvider = ({ children }) => {
    const getAuth = () => JSON.parse(secureLocalStorage.getItem('user') || null);
    const user = getAuth();
    const userId = user?.id;

    const [communityListingChat, setCommunityListingChat] = useState(null);
    const [selectedRoom, setSelectedRoom] = useState(null);
    const [selectedCommunity, setSelectedCommunity] = useState(null);
    const [selectedUser, setselectedUser] = useState(null);
    const [chatId, setChatId] = useState(null);
    const [messages, setMessages] = useState([]);
    const [messageInput, setMessageInput] = useState('');
    const [userListing, setUserListing] = useState(null);
    const [loadingUsers, setLoadingUsers] = useState(false);
    const [loadingMessages, setLoadingMessages] = useState(false);
    const [showEmojiPicker, setShowEmojiPicker] = useState(false);
    const [msgNotification, setMsgNotification] = useState([]);

    const navigate = useNavigate();
    const location = useLocation();
    const messageEndRef = useRef(null);
    const initializedRef = useRef(false);
    const emojiRef = useRef();

    const markChatAsRead = async (chat_id) => {
        try {
            await axios.post(`${process.env.REACT_APP_API_URL}mark-chat-as-read`, {
                chat_id,
                myid: userId
            });
        } catch (error) {
            console.error("Failed to mark chat as read:", error);
        }
    };

    const getNotification = async () => {
        try {
            const params = new URLSearchParams(location.search);
            const lastGroupId = params.get('group_id');

            const res = await axios.post(
                `${process.env.REACT_APP_API_URL}chat-notification?user_id=${userId}`
            );
            const notifications = res.data?.data || [];
            setMsgNotification(notifications);

            if (notifications.length > 0 && lastGroupId) {
                const listres = await axios.post(
                    `${process.env.REACT_APP_API_URL}get-users-chat?group_id=${lastGroupId}&myid=${userId}`
                );
                const users = listres.data.data || [];

                setUserListing(prev => {
                    let updatedList = Array.isArray(prev) ? [...prev] : [];

                    users.forEach(userItem => {
                        const index = updatedList.findIndex(item => item.chat_id === userItem.chat_id);

                        if (index !== -1) {
                            updatedList[index] = {
                                ...updatedList[index],
                                ...userItem
                            };
                            if (new Date(userItem.last_time) > new Date(updatedList[index].last_time)) {
                                const movedItem = updatedList.splice(index, 1)[0];
                                updatedList.unshift(movedItem);
                            }
                        } else {
                            updatedList.unshift(userItem);
                        }
                    });
                    updatedList.sort((a, b) => new Date(b.last_time) - new Date(a.last_time));
                    return updatedList;
                });
            }
        } catch (error) {
            console.log("Notification Fetching Error", error);
        }
    };

    useEffect(() => {
        const intervalId = setInterval(() => {
            getNotification();
        }, 5000);
        return () => clearInterval(intervalId);
    }, [selectedRoom]);


    useEffect(() => {
        const handleClickOutside = (event) => {
            if (emojiRef.current && !emojiRef.current.contains(event.target)) {
                setShowEmojiPicker(false);
            }
        };
        if (showEmojiPicker) document.addEventListener('mousedown', handleClickOutside);
        return () => document.removeEventListener('mousedown', handleClickOutside);
    }, [showEmojiPicker]);


    const handleOpenRoom = async (grp_id, communityData) => {
        try {
            setLoadingUsers(true);
            setSelectedRoom(null);
            setselectedUser(null);
            setMessages([]);
            setLoadingMessages(true);
            setSelectedRoom({
                type: 1,
                grp_id,
                community: communityData,
                forceRefresh: Date.now()
            });

            navigate(`?type=group&group_id=${grp_id}`);
            secureLocalStorage.setItem("last_group_id", grp_id);

            const res = await axios.post(`${process.env.REACT_APP_API_URL}get-room-id`, {
                type: 1,
                group_id: grp_id
            });
            const room_id = res.data.data.chat.id;

            const chatRes = await axios.post(`${process.env.REACT_APP_API_URL}get-chat-form-id`, {
                room_id,
                myid: userId
            });

            const listres = await axios.post(
                `${process.env.REACT_APP_API_URL}get-users-chat?group_id=${grp_id}&myid=${userId}`
            );
            setUserListing(listres.data.data);
            setSelectedRoom({ room_id, grp_id, type: 1, forceRefresh: Date.now() });
            setSelectedCommunity(communityData);
            setChatId(room_id);
            await markChatAsRead(room_id);
            setUserListing(prevList =>
                prevList?.map(item =>
                    item.chat_id === room_id ? { ...item, unread_count: 0 } : item
                )
            );
            setMessages(chatRes.data.data || []);
            setLoadingMessages(false);
            setLoadingUsers(false);
        } catch (error) {
            console.error(error);
            setLoadingUsers(false);
        }
    };

    const handleUserRoom = async (otherUserId, userData, grrp) => {
        try {
            const comutiy = grrp;
            setSelectedCommunity(comutiy);
            setMessages([]);
            setLoadingMessages(true);

            navigate(`?type=user&user_id=${otherUserId}&group_id=${comutiy}`);

            const res = await axios.post(`${process.env.REACT_APP_API_URL}get-room-id`, {
                type: 2,
                userid: otherUserId,
                myid: userId,
                group_id: parseInt(comutiy)
            });
            const room_id = res.data.data.chat.id;

            const chatRes = await axios.post(`${process.env.REACT_APP_API_URL}get-chat-form-id`, {
                room_id,
                myid: userId
            });

            setSelectedRoom({ room_id, type: 2, grp_id: comutiy });
            setselectedUser(userData);
            setChatId(room_id);

            await markChatAsRead(room_id);

            setUserListing(prevList =>
                prevList?.map(item =>
                    item.chat_id === room_id ? { ...item, unread_count: 0 } : item
                )
            );

            setMessages(chatRes.data.data || []);
            setLoadingMessages(false);
        } catch (error) {
            console.error(error);
        }
    };

    useEffect(() => {
        if (initializedRef.current) return;
        const params = new URLSearchParams(location.search);
        const type = params.get('type');

        const initUserChat = async () => {
            const userIdFromParams = params.get('user_id');
            const lastGroupId = params.get('group_id');

            if (!userListing && lastGroupId) {
                try {
                    const listres = await axios.post(`${process.env.REACT_APP_API_URL}get-users-chat?group_id=${lastGroupId}&myid=${userId}`);
                    const users = listres.data.data;
                    setUserListing(users);

                    const userObj = users.find(u => u.user.id.toString() === userIdFromParams);
                    if (userObj) {
                        initializedRef.current = true;
                        handleUserRoom(userIdFromParams, userObj.user, lastGroupId);
                    }
                } catch (err) {
                    console.error('Failed to fetch userListing from last group:', err);
                }
            } else {
                const userObj = userListing?.find(u => u.user.id.toString() === userIdFromParams);
                if (userObj) {
                    initializedRef.current = true;
                    handleUserRoom(userIdFromParams, userObj.user);
                }
            }
        };

        if (type === 'group') {
            const groupId = params.get('group_id');
            const group = communityListingChat?.find(g => g.community.id.toString() === groupId)?.community;

            if (group) {
                initializedRef.current = true;
                handleOpenRoom(groupId, group);
            }
        } else if (type === 'user') {
            initUserChat();
        }
    }, [communityListingChat, userListing, location.search]);


    useEffect(() => {
        const getComunityListingChat = async () => {
            try {
                const res = await axios.post(`${process.env.REACT_APP_API_URL}get-group-chat?userid=${userId}`);
                setCommunityListingChat(res.data.data);
            } catch (error) {
                console.log(error);
            }
        };
        getComunityListingChat();
    }, []);

    useEffect(() => {
        if (messageEndRef.current) {
            messageEndRef.current.scrollIntoView({ behavior: 'smooth' });
        }
    }, [messages, selectedRoom]);

    const sendMessage = async () => {
        if (!messageInput.trim()) return;
        try {
            await axios.post(`${process.env.REACT_APP_API_URL}send-message`, {
                chat_id: chatId,
                sender_id: userId,
                message: messageInput
            });

            setMessages(prev => [
                ...prev,
                { message: messageInput, sender_id: userId, created_at: new Date().toISOString() }
            ]);
            setMessageInput('');
        } catch (error) {
            console.error('Failed to send message:', error);
        }
    };

    useEffect(() => {
        let intervalId;
        const fetchNewMessages = async () => {
            if (!chatId) return;
            try {
                const res = await axios.post(`${process.env.REACT_APP_API_URL}get-chat-form-id`, {
                    room_id: chatId,
                    myid: userId
                });
                setMessages(res.data.data || []);
            } catch (error) {
                console.error("Error fetching messages:", error);
            }
        };
        if (selectedRoom) intervalId = setInterval(fetchNewMessages, 5000);
        return () => intervalId && clearInterval(intervalId);
    }, [chatId, selectedRoom, userId]);

    const filteredUserListing = userListing?.filter(user_list => user_list.user.id !== user.id);

    return (
        <ChatContext.Provider value={{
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
            getNotification,
            msgNotification,
            setSelectedRoom,
            setMessages,
            setSelectedCommunity,
            navigate
        }}>
            {children}
        </ChatContext.Provider>
    );
};

export const useChatContext = () => useContext(ChatContext);

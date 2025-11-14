import React from 'react'
import { Link } from 'react-router-dom'

const FriendsList = () => {
    return (
        <ul className="friends-list">
            <li>
                <div className="frnf-prf">
                    <img src="/dashboard/images/frnd-1.png" className="friend-1" alt />
                    <div className="friend-prof">
                        <h4>Joson Ranti</h4>
                        <h5>Profile</h5>
                    </div>
                    <i className="fa-solid fa-badge-check" />
                </div>
                <div>
                    <Link to="/dashboard/chat" className="frnd-chat"><i className="fa-regular fa-comment-dots" /></Link>
                </div>
            </li>
            <li>
                <div className="frnf-prf">
                    <img src="/dashboard/images/frnd-2.png" className="friend-1" alt />
                    <div className="friend-prof">
                        <h4>Joson Ranti</h4>
                        <h5>Profile</h5>
                    </div>
                    <i className="fa-solid fa-badge-check" />
                </div>
                <div>
                    <Link to="/dashboard/chat" className="frnd-chat"><i className="fa-regular fa-comment-dots" /></Link>
                </div>
            </li>
            <li>
                <div className="frnf-prf">
                    <img src="/dashboard/images/frnd-3.png" className="friend-1" alt />
                    <div className="friend-prof">
                        <h4>Joson Ranti</h4>
                        <h5>Profile</h5>
                    </div>
                    <i className="fa-solid fa-badge-check" />
                </div>
                <div>
                    <Link to="/dashboard/chat" className="frnd-chat"><i className="fa-regular fa-comment-dots" /></Link>
                </div>
            </li>
            <li>
                <div className="frnf-prf">
                    <img src="/dashboard/images/frnd-4.png" className="friend-1" alt />
                    <div className="friend-prof">
                        <h4>Joson Ranti</h4>
                        <h5>Profile</h5>
                    </div>
                    <i className="fa-solid fa-badge-check" />
                </div>
                <div>
                    <Link to="/dashboard/chat" className="frnd-chat"><i className="fa-regular fa-comment-dots" /></Link>
                </div>
            </li>
        </ul>
    )
}

export default FriendsList
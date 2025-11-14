import React from 'react'

const Session = () => {
    return (
        <div className="dashboar_page-content live-feed-page">
            <div className="row">
                <div className="feed-head">
                    <h3>Private Session</h3>
                </div>
                <div className="col-xl-8 col-lg-8">
                    <img src='images/video-call.jpg' />
                </div>
                <div className="col-xl-4 col-lg-4">
                    <div className="chat-wrapper">
                        <div className='scrollbar-chat'>
                            <div className="chat-message message-left">
                                <div className="chat-avatar"><img src="images/user-1.jpg" alt="User A" /></div>
                                <div className="chat-bubble bubble-blue">Hi! I have a question about my upcoming appointment.</div>
                                <div className="chat-time">14:42</div>
                            </div>

                            <div className="chat-message message-right">
                                <div className="chat-avatar"><img src="images/dam_2.jpg" alt="User B" /></div>
                                <div className="chat-bubble bubble-dark">Sure! How can I help you?</div>
                                <div className="chat-time">14:43</div>
                            </div>

                            <div className="chat-message message-left">
                                <div className="chat-avatar"><img src="images/user-1.jpg" alt="User A" /></div>
                                <div className="chat-bubble bubble-blue">Can I reschedule my appointment to next Monday at 10:00 AM?</div>
                                <div className="chat-time">14:43</div>
                            </div>

                            <div className="chat-message message-right">
                                <div className="chat-avatar"><img src="images/dam_2.jpg" alt="User B" /></div>
                                <div className="chat-bubble bubble-dark">Let me check... Yes, next Monday at 10:00 AM is available.</div>
                                <div className="chat-time">14:44</div>
                            </div>

                            <div className="chat-message message-right">
                                <div className="chat-avatar"><img src="images/dam_2.jpg" alt="User B" /></div>
                                <div className="chat-bubble bubble-dark">You're welcome! Appointment confirmed.</div>
                                <div className="chat-time">14:45</div>
                            </div>

                            <div className="chat-message message-left">
                                <div className="chat-avatar"><img src="images/user-1.jpg" alt="User A" /></div>
                                <div className="chat-bubble bubble-blue">Great! Thank you so much.</div>
                                <div className="chat-time">14:46</div>
                            </div>
                        </div>

                        <div className="chat-input-wrapper">
                            <div className="chat-avatar"><img src="images/user-1.jpg" alt="User A" /></div>
                            <input className="chat-text-input" type="text" placeholder="Your message" />
                            <button className="chat-send-button">SEND</button>
                        </div>
                    </div>

                </div>
            </div>
        </div>
    )
}

export default Session

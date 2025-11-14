import React from 'react'
import { Link } from 'react-router-dom'
const about = () => {
    return (
        <div className="dashboar_page-content live-feed-page">
            {/* Page Content */}
            <div className="row">
                <div className="feed-head">
                    <h3>Live Feed</h3>
                </div>
                <div className="col-xl-8 col-lg-8">
                    <div className="feed-box">
                        <div className="feed-image">
                            <img src="images/feed-img-1.jpg" className="feed-img-1" alt />
                        </div>
                        <div className="feed-content">
                            <ul className="fead-prf-list">
                                <li>
                                    <div className="feed-img">
                                        <img src="images/fp-1.jpg" className="fp-1" alt />
                                        <h6>member since july 2025</h6>
                                    </div>
                                    <div className="feed-info">
                                        <h4>duis quis ipsum eiusmod</h4>
                                        <Link to="#">public community</Link>
                                        <Link to="#"><i className="fas fa-circle" /> 65.3k members</Link>
                                    </div>
                                </li>
                                <li>
                                    <div className="fead-review">
                                        <Link to="#"><i className="fas fa-bell" /></Link>
                                        <div className="review-client">
                                            <img src="images/fpc-1.png" className="fpc-1" alt />
                                            <p>Lorem ipsum dolor sit amet, consectetur adipis</p>
                                        </div>
                                    </div>
                                </li>
                            </ul>
                            <ul className="fead-bottom">
                                <li>
                                    <Link to="#">about </Link>
                                </li>
                                <li>
                                    <Link to="#">forum</Link>
                                </li>
                                <li>
                                    <Link to="#">members</Link>
                                </li>
                                <li>
                                    <Link to="#">events</Link>
                                </li>
                            </ul>
                        </div>
                    </div>
                    <div className='about-fold'>
                        <h2>About Us</h2>
                        <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.</p>
                        <p>Sed ut perspiciatis unde omnis iste natus error sit voluptatem accusantium doloremque laudantium, totam rem aperiam, eaque ipsa quae ab illo inventore veritatis et quasi architecto beatae vitae dicta sunt explicabo. Nemo enim ipsam voluptatem quia voluptas sit aspernatur aut odit aut fugit, sed quia consequuntur magni dolores eos qui ratione voluptatem sequi nesciunt. Neque porro quisquam est, qui dolorem ipsum quia dolor sit amet, consectetur, adipisci velit, sed quia non numquam eius modi tempora incidunt ut labore et dolore magnam aliquam quaerat voluptatem. Ut enim ad minima veniam, quis nostrum exercitationem ullam corporis suscipit laboriosam, nisi ut aliquid ex ea commodi consequatur? Quis autem vel eum iure reprehenderit qui in ea voluptate velit esse quam nihil molestiae consequatur, vel illum qui dolorem eum fugiat quo voluptas nulla pariatur</p>
                    </div>
                </div>
                <div className="col-xl-4 col-lg-4">
                    <div className="comunity-box">
                        <div className="comunity-head">
                            <h3>my community</h3>
                        </div>
                        <ul className="comunity-list">
                            <li>
                                <Link to="#"><img src="images/cm-1.png" className="cm-1" alt /><span>ui/ux community....</span></Link>
                            </li>
                            <li>
                                <Link to="#"><img src="images/cm-2.png" className="cm-1" alt /><span>sambat coding</span></Link>
                            </li>
                            <li>
                                <Link to="#"><img src="images/cm-3.png" className="cm-1" alt /><span>android dev indo</span></Link>
                            </li>
                            <li>
                                <Link to="#"><img src="images/cm-4.png" className="cm-1" alt /><span>semarang computer</span></Link>
                            </li>
                        </ul>
                        <div className="comunity-head">
                            <h3>similar community</h3>
                        </div>
                        <ul className="comunity-list">
                            <li>
                                <Link to="#"><img src="images/cm-5.png" className="cm-1" alt /><span>sambat coding </span></Link>
                            </li>
                            <li>
                                <Link to="#"><img src="images/cm-6.png" className="cm-1" alt /><span>android dev indo </span></Link>
                            </li>
                            <li>
                                <Link to="#"><img src="images/cm-7.png" className="cm-1" alt /><span>semarang computer </span></Link>
                            </li>
                        </ul>
                        <div className="friends-box">
                            <div className="comunity-head">
                                <h3>friends (354 online)</h3>
                            </div>
                            <ul className="friends-list">
                                <li>
                                    <div className="frnf-prf">
                                        <img src="images/frnd-1.png" className="friend-1" alt />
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
                                        <img src="images/frnd-2.png" className="friend-1" alt />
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
                                        <img src="images/frnd-3.png" className="friend-1" alt />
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
                                        <img src="images/frnd-4.png" className="friend-1" alt />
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
                        </div>
                    </div>
                </div>
            </div>
            {/* Page Content */}
        </div>

    )
}

export default about

import React from 'react'
import './PlayVideo.css'
import video1 from '../../assets/video.mp4'
import like from '../../assets/like.png'
import dislike from '../../assets/dislike.png'
import share from '../../assets/share.png'
import save from '../../assets/save.png'
import jack from '../../assets/jack.png'
import user_profile from '../../assets/user_profile.jpg'

const PlayVideo = () => {
    return (
        <div className='play-video'>
            <video src={video1} autoPlay controls muted></video>
            <h3>Best YT Chanel To learn web Dev</h3>
            <div className="play-video-info">
                <p>15252 Views &bull; 2 days ago</p>
                <div>
                    <span><img src={like} alt="" /> 1525</span>
                    <span><img src={dislike} alt="" /> 2</span>
                    <span><img src={share} alt="" /> Share</span>
                    <span><img src={save} alt="" /> Save</span>
                </div>
            </div>
            <hr />
            <div className="publisher">
                <img src={jack} alt="" />
                <div>
                    <p>GreatStack</p>
                    <span>1M Subscribers</span>
                </div>
                <button>Subscribe</button>
            </div>
            <div className="vid-discription">
                <p>Chanel to make life easy</p>
                <p>subscribe GreatStack to watch more tutroisels</p>
                <hr />
                <h4>130 Comments</h4>
                <div className="comment">
                    <img src={user_profile} alt="" />
                    <div>
                        <h3>130 Comment</h3>
                        <div className="comment">
                            <img src={user_profile} alt="" />
                            <div>
                                <h3>Jack Nicholsn <span>1 day ago</span></h3>
                                <p>Doja Cat’s new album, ‘Vie’ out now: https://doja
                                    cat.lnk.to/vie Purchase the Love Languages Vinyl Collection:
                                    https://dojacat.lnk.to/vie/dojacatstore Unlock the Vie profile frame and exclusive content from Doja Cat on TikTok: https://dojacat.lnk.to</p>
                                <div className='comment-action'>
                                    <img src={like} alt="" />
                                    <span>244</span>
                                    <img src={dislike} alt="" />
                                </div>
                            </div>
                        </div>
                        <div className="comment">
                            <img src={user_profile} alt="" />
                            <div>
                                <h3>Jack Nicholsn <span>1 day ago</span></h3>
                                <p>Doja Cat’s new album, ‘Vie’ out now: https://doja
                                    cat.lnk.to/vie Purchase the Love Languages Vinyl Collection:
                                    https://dojacat.lnk.to/vie/dojacatstore Unlock the Vie profile frame and exclusive content from Doja Cat on TikTok: https://dojacat.lnk.to</p>
                                <div className='comment-action'>
                                    <img src={like} alt="" />
                                    <span>244</span>
                                    <img src={dislike} alt="" />
                                </div>
                            </div>
                        </div>
                        <div className="comment">
                            <img src={user_profile} alt="" />
                            <div>
                                <h3>Jack Nicholsn <span>1 day ago</span></h3>
                                <p>Doja Cat’s new album, ‘Vie’ out now: https://doja
                                    cat.lnk.to/vie Purchase the Love Languages Vinyl Collection:
                                    https://dojacat.lnk.to/vie/dojacatstore Unlock the Vie profile frame and exclusive content from Doja Cat on TikTok: https://dojacat.lnk.to</p>
                                <div className='comment-action'>
                                    <img src={like} alt="" />
                                    <span>244</span>
                                    <img src={dislike} alt="" />
                                </div>
                            </div>
                        </div>
                        <div className="comment">
                            <img src={user_profile} alt="" />
                            <div>
                                <h3>Jack Nicholsn <span>1 day ago</span></h3>
                                <p>Doja Cat’s new album, ‘Vie’ out now: https://doja
                                    cat.lnk.to/vie Purchase the Love Languages Vinyl Collection:
                                    https://dojacat.lnk.to/vie/dojacatstore Unlock the Vie profile frame and exclusive content from Doja Cat on TikTok: https://dojacat.lnk.to</p>
                                <div className='comment-action'>
                                    <img src={like} alt="" />
                                    <span>244</span>
                                    <img src={dislike} alt="" />
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default PlayVideo
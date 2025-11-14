import React from 'react'
import { Link } from 'react-router-dom'

const SimilarComunityList = () => {
    return (
        <ul className="comunity-list">
            <li>
                <Link to="#"><img src="/dashboard/images/cm-5.png" className="cm-1" alt /><span>sambat coding </span></Link>
            </li>
            <li>
                <Link to="#"><img src="/dashboard/images/cm-6.png" className="cm-1" alt /><span>android dev indo </span></Link>
            </li>
            <li>
                <Link to="#"><img src="/dashboard/images/cm-7.png" className="cm-1" alt /><span>semarang computer </span></Link>
            </li>
        </ul>
    )
}

export default SimilarComunityList
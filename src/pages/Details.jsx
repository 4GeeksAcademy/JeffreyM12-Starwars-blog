import useGlobalReducer from "../hooks/useGlobalReducer.jsx";
import React, { useState, useEffect } from 'react'
import { useParams, Link } from 'react-router-dom';

export const Details = () => {
    
    // also fetching the API here, since this is the details page
    const { type, uid } = useParams();
    const [details, setDetails] = useState({});

    useEffect(() => {
        const fetchDetailsData = async () => {
            const response = await fetch(`https://www.swapi.tech/api/${type}/${uid}`);
            const json = await response.json();
            setDetails(json.result.properties)
        }
        fetchDetailsData()
    } , [type, uid])
    
    return (
        <div className="container text-center mt-4">
            <div className="row align-items-start">
                <div className="col mt-4 mb-4">
                    <img src={`https://github.com/breatheco-de/swapi-images/blob/master/public/images/${type}/${uid}.jpg?raw=true`} 
                    className="card-img-top h-100 w-25" 
                    alt="..."/>
                </div>
                <h1 className="text-danger">{details.name}</h1>
                <div className="col mt-4">
                    {Object.entries(details).map(([key, value]) => (
                        <p key={key}><strong>{key}:</strong> {value}</p>
                    ))}
                </div>
                <div className="col mt-5">
                    <Link to="/" className="btn btn-danger">
                        Go back
                    </Link>
                </div>
            </div>
        </div>
    )
}
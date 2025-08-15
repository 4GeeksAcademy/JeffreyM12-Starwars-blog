import useGlobalReducer from "../hooks/useGlobalReducer.jsx";
import React from 'react';
import { Link } from 'react-router-dom';


export const Card = ({type, itemProperties, uid}) => {

    const {store, dispatch} =useGlobalReducer()

        return (
            <div className="card ms-3" style={{minWidth: 18+"rem"}}>
                <img src={`https://github.com/breatheco-de/swapi-images/blob/master/public/images/${type}/${uid}.jpg?raw=true`} className="card-img-top" alt="..."/>
                <div className="card-body">
                    {type == "people" ? <PeopleBody props = {itemProperties} uid = {uid}/> 
                    : type == "planets" ? <PlanetsBody props = {itemProperties} uid = {uid}/> 
                    : type == "vehicles" ? <VehiclesBody props = {itemProperties} uid = {uid}/> 
                    : "not a valid type"} 
                </div>
            </div>
        );
}

const PeopleBody = ({props, type, uid}) => {

    const {store, dispatch} =useGlobalReducer()

    return (
        <>
            <h5 className="card-title">{props.name}</h5>
            <p className="card-text">Gender: {props.gender}</p>
            <p className="card-text">Hair color: {props.hair_color}</p>
            <p className="card-text">Eye color: {props.eye_color}</p>
            <Link to={`/details/people/${uid}`} className="btn btn-primary">
                Learn more!
            </Link>
            {/* <a href="#" className="btn btn-warning">Favorites</a> */}
            <button className="btn btn-warning" 
            onClick={() => dispatch({payload:{name: props.name, type: "people", uid: uid},type: "TOGGLE_FAVORITES"})}>
                Favorite
            </button>
        </>
    )
}
const PlanetsBody = ({props, type, uid}) => {

    const {store, dispatch} =useGlobalReducer()

    return (
        <>
            <h5 className="card-title">{props.name}</h5>
            <p className="card-text">Population: {props.population}</p>
            <p className="card-text">Terrain: {props.terrain}</p>
            <Link to={`/details/planets/${uid}`} className="btn btn-primary">
                Learn more!
            </Link>
            <button className="btn btn-warning" 
            onClick={() => dispatch({payload:{name: props.name, type: "planets", uid: uid},type: "TOGGLE_FAVORITES"})}>
                Favorite
            </button>
        </>
    )
}
const VehiclesBody = ({props, type, uid}) => {

    const {store, dispatch} =useGlobalReducer()

    return (
        <>
            <h5 className="card-title">{props.name}</h5>
            <p className="card-text">Crew: {props.crew}</p>
            <p className="card-text">Cargo Capacity: {props.cargo_capacity}</p>
            <Link to={`/details/vehicles/${uid}`} className="btn btn-primary">
                Learn more!
            </Link>
            <button className="btn btn-warning" 
            onClick={() => dispatch({payload:{name: props.name, type: "vehicles", uid: uid},type: "TOGGLE_FAVORITES"})}>
                Favorite
            </button>
        </>
    )
}
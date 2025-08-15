import rigoImageUrl from "../assets/img/rigo-baby.jpg";
import useGlobalReducer from "../hooks/useGlobalReducer.jsx";
import React, { useState, useEffect } from 'react'
import { Card } from "../components/Card.jsx";

export const Home = () => {

	// fetching the API here
	// this home file will be the grid view

  const [data, setData] = useState([]);
  const [people, setPeople] = useState([]);
  const [planets, setPlanets] = useState([]);
  const [vehicles, setVehicles] = useState([]);

  const {store, dispatch} = useGlobalReducer()

  useEffect(() => {
	const fetchPeopleData = async () => {
		const response = await fetch("https://www.swapi.tech/api/people/?expanded=true")
		const json = await response.json();
        setPeople(json.results);
	}
	const fetchPlanetsData = async () => {
		const response = await fetch("https://www.swapi.tech/api/planets/?expanded=true")
		const json = await response.json();
        setPlanets(json.results);
	}
	const fetchVehiclesData = async () => {
		const response = await fetch("https://www.swapi.tech/api/vehicles/?expanded=true")
		const json = await response.json();
        setVehicles(json.results);
	}
	fetchPeopleData()
	fetchPlanetsData()
	fetchVehiclesData()
  }, [])



	return (
		<div className=" mt-5">
			<div className="mt-3">
				<h1 className="text-danger">People</h1>
				<div className="d-flex flex-row overflow-x-auto">
					{people.map((person) => (
						<Card type="people" key={person._id} itemProperties={person.properties} uid={person.uid}/>
					))}
				</div>
			</div>
			<div className="mt-3">
				<h1 className="text-danger">Planets</h1>
				<div className="d-flex flex-row overflow-x-auto">
					{planets.map((planet) => (
						<Card type="planets" key={planet._id} itemProperties={planet.properties} uid={planet.uid}/>
					))}
				</div>
			</div>
			<div className="mt-3">
				<h1 className="text-danger">Vehicles</h1>
				<div className="d-flex flex-row overflow-x-auto">
					{vehicles.map((vehicle) => (
						<Card type="vehicles" key={vehicle._id} itemProperties={vehicle.properties} uid={vehicle.uid}/>
					))}
				</div>
			</div>
		</div>
	);
}; 
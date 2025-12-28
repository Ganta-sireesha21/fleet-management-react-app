import { useState, useCallback } from "react";
import Sidebar from "../components/Sidebar";
import Fleetcard from "../components/Fleetcard";
import Navbar  from "./components/Navbar";
export default function Admin() {
    const [Fleet, setFleet] = useState([]);
    const addFleet = useCallback((newFleet) => {
        setFleet(prev => [...prev, newFleet]);
    }, []);
    const updateDriver = useCallback((id, newDriver) => {
        setFleet(prev => prev.map(vehicle => vehicle.id === id ? {...vehicle, driver: newDriver} : vehicle));
    }, []);
    const toggleAvailibility = useCallback((id) => {
        setFleet(prev => prev.map(vehicle => vehicle.id === id ? {...vehicle, availability: !vehicle.availability} : vehicle));
    }, []);
    const deleteVehicle = useCallback((id) => {
        setFleet(prev => prev.filter(vehicle => vehicle.id !== id));
    }, []);
    return ( 
        <div style={{display:"flex"}}>
            <Sidebar addFleet={addFleet} />
            <div style={{flex:1, padding:10}}>
                <Navbar />
                <div style={{display:"grid", gridTemplateColumns:"repeat(3, 1fr)", gap:10}}>
                    {Fleet.map(vehicle => (
                        <Fleetcard
                            key={vehicle.id}
                            vehicle={vehicle}
                            updateDriver={updateDriver}
                            toggleAvailibility={toggleAvailibility}
                            deleteVehicle={deleteVehicle}
                        />
                    ))}
                </div>
            </div>
        </div>
    );
}
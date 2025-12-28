import { useState } from "react";
export default function Sidebar({ addFleet}) {
    const [from, setForm] = useState({
        reg: "",
        category: "",
        driver: "",
        availability: "",
    });
    const handleSubmit = () => {
        if (!from.reg || !from.category || !from.driver ) {
            alert("All fields requried");
            return
        }
        addFleet ({
            ...from,
            id:Date.now(),
            availability:from.availability === "Available",
        });
        setForm({
            reg: "",
            category: "",
            driver: "",
            availability: "Available",
        });
    };
    return (
        <div style={{width:250, padding:10 }}>
            <h3>Add Fleet</h3>
            <input 
            placeholder="Reg No"
            value={from.reg}
            onChange={(e) => setForm({...from, reg:e.target.value})}
            />
            <select
            value={from.category}
            onChange={(e)=>setForm({...from,category.value})}
            >
                <option value="">select category</option>
                <option>Auto</option>
                <option>Truck</option>
                <option>Car</option>
                <option>Bus</option>
            </select>
            <input
            placeholder="Driver Name"
            value={from.driver}
            onChange={(e) => setForm({...from,driver:e.target.value})}
            />
            <select 
            value={from.availability}
             onChange={(e) => setForm({...from,availability:e.target.value})}>
                <option value="Available">Available</option>
                <option value="Not Available">Not Available</option>
            </select>
            <button onClick={handleSubmit}>Add Fleet</button>
        </div>
    );
    
}
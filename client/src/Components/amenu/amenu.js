import axios from "axios";
import React, { useState } from "react";

export function Amenu() {
    const [menuname, setMenuName] = useState('');
    const [menudescription, setMenuDescription] = useState('');
    const [price, setPrice] = useState('');
    const [category, setCategory] = useState('');
    const [imageurl, setImageUrl] = useState('');

    function addmenu(event) {
        event.preventDefault();

        var key = {
            menuname: menuname,
            menudescription: menudescription,
            price: price,
            category: category,
            imageurl: imageurl,
        };

        if (menuname === "") return alert("Enter the Menu Name");
        if (menudescription === "") return alert("Enter the Description");
        if (price === "") return alert("Enter the Price");
        if (category === "") return alert("Enter the Category");
        if (imageurl === "") return alert("Enter the Image URL");

        axios.post("http://localhost:5140/addmenu/", key)
            .then((res) => {
                if (res.data.status === "error") {
                    alert("Menu Not Added");
                } else if (res.data.status === "success") {
                    alert("Menu Added Successfully!");
                }
            })
            .catch(() => {
                alert("Server Error or Backend Not Running!");
            });
    }

    return (
        <>
            <div className="menumain container-fluid">
                <div className="container text-center title">
                    <h3>ADD MENU - ANNAPOORNA</h3>
                </div>
                <div className="addmenu container w-50 p-4">
                    <form onSubmit={addmenu}>
                        <div className="d-flex flex-column text-start">
                            <label>Menu Name</label>
                            <input type="text" className="form-control mb-3" placeholder="Enter menu name" onChange={(e) => setMenuName(e.target.value)} />
                            <label>Description</label>
                            <textarea rows="3" className="form-control mb-3" placeholder="Enter menu description" onChange={(e) => setMenuDescription(e.target.value)}></textarea>
                            <label>Price</label>
                            <input type="text" className="form-control mb-3" placeholder="Enter price" onChange={(e) => setPrice(e.target.value)} />
                            <label>Category</label>
                            <input type="text" className="form-control mb-3" placeholder="Enter category" onChange={(e) => setCategory(e.target.value)} />
                            <label>Image URL</label>
                            <input type="text" className="form-control mb-4" placeholder="Paste image link here" onChange={(e) => setImageUrl(e.target.value)} />
                            <input type="submit" className="btn btn-secondary p-2" value="ADD MENU" />
                        </div>
                    </form>
                </div>
            </div>
        </>
    );
}

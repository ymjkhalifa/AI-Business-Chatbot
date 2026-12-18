import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import "../css/AdminDashboard.css";
const API_URL = import.meta.env.VITE_API_URL || "http://localhost:5000";

function AdminDashboard() {
    const navigate = useNavigate();
    const [user, setUser] = useState(null);
    const [properties, setProperties] = useState([]);
    const [showForm, setShowForm] = useState(false);
    const [message, setMessage] = useState("");
    const [editingPropertyId, setEditingPropertyId] = useState(null);
    

    const [formData, setFormData] = useState({
        name: "",
        city: "",
        area: "",
        type: "",
        propertyType: "",
        price: "",
        bedrooms: 0,
        status: "Available",
        description: ""
    });
    const handleChange = (e) => {
    setFormData({
        ...formData,
        [e.target.name]: e.target.value
    });
};

    useEffect(() => {
       const savedUser = localStorage.getItem("user");

if (!savedUser) {
    navigate("/login");
    return;
}

const loggedInUser = JSON.parse(savedUser);

if (loggedInUser.role !== "admin") {
    navigate("/chatbot");
    return;
}

setUser(loggedInUser);

        fetchProperties();
    }, [navigate]);

    const fetchProperties = async () => {
        try {
           const response = await fetch(
    `${API_URL}/api/properties`
);
            const data = await response.json();

            console.log("PROPERTIES:", data);

            setProperties(data);

        } catch (error) {
            console.error("PROPERTY ERROR:", error);
        }
    };

    const handleSubmit = async (e) => {
    e.preventDefault();

    setMessage("");

    const isEditing = editingPropertyId !== null;

    try {
        

        const url = isEditing
            ? `${API_URL}/api/properties/${editingPropertyId}`
            : `${API_URL}/api/properties`;

        const response = await fetch(url, {
            method: isEditing ? "PUT" : "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(formData)
        });

        const data = await response.json();

        if (!response.ok) {
            setMessage(
                data.message ||
                (isEditing
                    ? "Unable to update property."
                    : "Unable to add property.")
            );
            return;
        }

        setMessage(
            isEditing
                ? "Property updated successfully!"
                : "Property added successfully!"
        );

        setFormData({
            name: "",
            city: "",
            area: "",
            type: "",
            propertyType: "",
            price: "",
            bedrooms: 0,
            status: "Available",
            description: ""
        });

        setEditingPropertyId(null);
        setShowForm(false);

        fetchProperties();

    } catch (error) {
        console.error(
            isEditing
                ? "UPDATE PROPERTY ERROR:"
                : "ADD PROPERTY ERROR:",
            error
        );

        setMessage("Unable to connect to the server.");
    }
};

    const handleDelete = async (propertyId) => {
    const confirmed = window.confirm(
        "Are you sure you want to delete this property?"
    );

    if (!confirmed) {
        return;
    }

    try {
        const response = await fetch(
            `${API_URL}/api/properties/${propertyId}`,
            {
                method: "DELETE"
            }
        );

        const data = await response.json();

        if (!response.ok) {
            alert(data.message || "Unable to delete property.");
            return;
        }

        setProperties((currentProperties) =>
            currentProperties.filter(
                (property) => property.id !== propertyId
            )
        );

        alert("Property deleted successfully.");

    } catch (error) {
        console.error("DELETE PROPERTY ERROR:", error);

        alert("Unable to connect to the server.");
    }
};
const handleEdit = (property) => {
    setEditingPropertyId(property.id);

    setFormData({
        name: property.name,
        city: property.city,
        area: property.area,
        type: property.type,
        propertyType: property.propertyType,
        price: property.price,
        bedrooms: property.bedrooms || 0,
        status: property.status || "Available",
        description: property.description || ""
    });

    setMessage("");
    setShowForm(true);
};

    return (
        <div className="admin-page">

            <header className="admin-header">
                <div>
                    <h1>Admin Dashboard</h1>
                    <p>Manage Swift Properties from one place.</p>
                </div>

                {user && (
                    <div className="admin-user">
                        <span>{user.name}</span>
                        <small>{user.email}</small>
                    </div>
                )}
            </header>

            <main className="admin-content">

                <section className="dashboard-stats">

                    <div className="stat-card">
                        <h3>Total Properties</h3>
                        <strong>{properties.length}</strong>
                    </div>

                    <div className="stat-card">
                        <h3>Available</h3>

                        <strong>
                            {
                                properties.filter(
                                    (property) =>
                                        property.status === "Available"
                                ).length
                            }
                        </strong>
                    </div>

                    <div className="stat-card">
                        <h3>Customers</h3>
                        <strong>0</strong>
                    </div>

                </section>

                <section className="properties-section">

                    <div className="section-heading">

                        <div>
                            <h2>Properties</h2>

                            <p>
                                Manage properties in the Swift Properties inventory.
                            </p>
                        </div>

                        <button
                            type="button"
                            className="add-property-button"
                            onClick={() => {
                                setMessage("");
                                setShowForm(true);
                            }}
                        >
                            + Add Property
                        </button>

                    </div>

                    {message && (
                        <p className="property-message">
                            {message}
                        </p>
                    )}

                    {showForm && (
                        <div className="property-form">

                            <div className="property-form-header">

                                <div>
                                    <h2>Add New Property</h2>

                                    <p>
                                        Enter the property details below.
                                    </p>
                                </div>

                                <button
                                    type="button"
                                    className="close-form-button"
                                    onClick={() => setShowForm(false)}
                                >
                                    ×
                                </button>

                            </div>

                            <form onSubmit={handleSubmit}>

                                <div className="form-grid">

                                    <div className="form-group">
                                        <label>Property Name</label>

                                        <input
                                            type="text"
                                            name="name"
                                            value={formData.name}
                                            onChange={handleChange}
                                            placeholder="e.g. Sunrise Estate"
                                            required
                                        />
                                    </div>

                                    <div className="form-group">
                                        <label>City</label>

                                        <input
                                            type="text"
                                            name="city"
                                            value={formData.city}
                                            onChange={handleChange}
                                            placeholder="e.g. Kano"
                                            required
                                        />
                                    </div>

                                    <div className="form-group">
                                        <label>Area</label>

                                        <input
                                            type="text"
                                            name="area"
                                            value={formData.area}
                                            onChange={handleChange}
                                            placeholder="e.g. Nassarawa"
                                            required
                                        />
                                    </div>

                                    <div className="form-group">
                                        <label>Type</label>

                                        <select
                                            name="type"
                                            value={formData.type}
                                            onChange={handleChange}
                                            required
                                        >
                                            <option value="">
                                                Select type
                                            </option>

                                            <option value="House">
                                                House
                                            </option>

                                            <option value="Apartment">
                                                Apartment
                                            </option>

                                            <option value="Land">
                                                Land
                                            </option>
                                        </select>
                                    </div>

                                    <div className="form-group">
                                        <label>Property Type</label>

                                        <input
                                            type="text"
                                            name="propertyType"
                                            value={formData.propertyType}
                                            onChange={handleChange}
                                            placeholder="e.g. 4 Bedroom Duplex"
                                            required
                                        />
                                    </div>

                                    <div className="form-group">
                                        <label>Price</label>

                                        <input
                                            type="number"
                                            name="price"
                                            value={formData.price}
                                            onChange={handleChange}
                                            placeholder="e.g. 50000000"
                                            required
                                        />
                                    </div>

                                    <div className="form-group">
                                        <label>Bedrooms</label>

                                        <input
                                            type="number"
                                            name="bedrooms"
                                            value={formData.bedrooms}
                                            onChange={handleChange}
                                            min="0"
                                        />
                                    </div>

                                    <div className="form-group">
                                        <label>Status</label>

                                        <select
                                            name="status"
                                            value={formData.status}
                                            onChange={handleChange}
                                        >
                                            <option value="Available">
                                                Available
                                            </option>

                                            <option value="Sold">
                                                Sold
                                            </option>

                                            <option value="Reserved">
                                                Reserved
                                            </option>
                                        </select>
                                    </div>

                                </div>

                                <div className="form-group">
                                    <label>Description</label>

                                    <textarea
                                        name="description"
                                        value={formData.description}
                                        onChange={handleChange}
                                        rows="4"
                                        placeholder="Describe the property..."
                                    ></textarea>
                                </div>

                                <div className="form-actions">

                                    <button
                                        type="button"
                                        className="cancel-property-button"
                                        onClick={() => setShowForm(false)}
                                    >
                                        Cancel
                                    </button>

                                    <button
                                        type="submit"
                                        className="save-property-button"
                                    >
                                        Save Property
                                    </button>

                                </div>

                            </form>

                        </div>
                    )}

                    <div className="properties-table-wrapper">

                        <table className="properties-table">

                            <thead>
                            <tr>
                            <th>Property</th>
                            <th>Location</th>
                            <th>Type</th>
                            <th>Price</th>
                            <th>Status</th>
                            <th>Action</th>
                            </tr>
                            </thead>

                            <tbody>

                                {properties.map((property) => (
                                    <tr key={property.id}>

                                        <td>
                                            <strong>
                                                {property.name}
                                            </strong>
                                        </td>

                                        <td>
                                            {property.area}, {property.city}
                                        </td>

                                        <td>
                                            {property.propertyType}
                                        </td>

                                        <td>
                                            ₦
                                            {Number(
                                                property.price
                                            ).toLocaleString()}
                                        </td>

                                        <td>
                                            <span className="property-status">
                                                {property.status}
                                            </span>
                                        </td>
  <td>
    <button
        type="button"
        className="delete-property-button"
        onClick={() => handleDelete(property.id)}
    >
        Delete
    </button>
</td>

                                    </tr>
                                ))}

                            </tbody>

                        </table>

                    </div>

                </section>

            </main>

        </div>
    );
}

export default AdminDashboard;
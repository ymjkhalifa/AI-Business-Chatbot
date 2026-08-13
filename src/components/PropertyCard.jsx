import "./PropertyCard.css";

const PropertyCard = ({ property }) => {

    return (

        <div className="property-card">

            <img
                src={property.image}
                alt={property.title}
                className="property-image"
            />

            <div className="property-details">

                <h3>{property.title}</h3>

                <p>📍 {property.location}</p>

                <p>🛏 {property.bedrooms} Bedrooms</p>

                <h4>{property.price}</h4>

                <button>
                    View Details
                </button>

            </div>

        </div>

    );

};

export default PropertyCard;
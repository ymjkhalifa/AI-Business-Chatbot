import { Link } from "react-router-dom";
import "../css/button.css";

const Button = ({
    text,
    type = "button",
    variant = "primary",
    onClick,
    link,
}) => {
    if (link) {
        return (
            <Link
                to={link}
                className={`btn ${variant}`}
            >
                {text}
            </Link>
        );
    }

    return (
        <button
            type={type}
            className={`btn ${variant}`}
            onClick={onClick}
        >
            {text}
        </button>
    );
};

export default Button;
import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import OpenAI from "openai";
import mysql from "mysql2/promise";
import bcrypt from "bcrypt";


dotenv.config();
const db = await mysql.createConnection({
    host: process.env.DB_HOST,
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    database: process.env.DB_NAME,
    port: process.env.DB_PORT,
});

console.log("✅ MySQL connected successfully");


const app = express();
const PORT = 5000;

app.use(cors());
app.use(express.json());

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});
const conversations = new Map();

app.get("/", (req, res) => {
  res.send("Swift AI backend is running 🚀");
});
app.post("/api/register", async (req, res) => {
    try {
        const { name, email, password } = req.body;

        if (!name || !email || !password) {
            return res.status(400).json({
                message: "All fields are required."
            });
        }

        const [existingUsers] = await db.query(
            "SELECT id FROM users WHERE email = ?",
            [email]
        );

        if (existingUsers.length > 0) {
            return res.status(409).json({
                message: "An account with this email already exists."
            });
        }

        const hashedPassword = await bcrypt.hash(password, 10);

        await db.query(
            `INSERT INTO users (name, email, password, role)
             VALUES (?, ?, ?, 'customer')`,
            [name, email, hashedPassword]
        );

        res.status(201).json({
            message: "Account created successfully."
        });

    } catch (error) {
        console.error("Registration error:", error);

        res.status(500).json({
            message: "Something went wrong while creating the account."
        });
    }
});


app.post("/api/login", async (req, res) => {
    try {
        const { email, password } = req.body;

        if (!email || !password) {
            return res.status(400).json({
                message: "Email and password are required."
            });
        }

        const [users] = await db.query(
            "SELECT * FROM users WHERE email = ?",
            [email]
        );

        if (users.length === 0) {
            return res.status(401).json({
                message: "Invalid email or password."
            });
        }

        const user = users[0];

        const passwordMatch = await bcrypt.compare(
            password,
            user.password
        );

        if (!passwordMatch) {
            return res.status(401).json({
                message: "Invalid email or password."
            });
        }

        res.json({
            message: "Login successful.",
            user: {
                id: user.id,
                name: user.name,
                email: user.email,
                role: user.role
            }
        });

    } catch (error) {
        console.error("Login error:", error);

        res.status(500).json({
            message: "Something went wrong while logging in."
        });
    }
});
app.get("/api/properties", async (req, res) => {
    try {
        const [properties] = await db.query(
            "SELECT * FROM properties ORDER BY id DESC"
        );

        res.json(properties);

    } catch (error) {
        console.error("Error fetching properties:", error);

        res.status(500).json({
            message: "Unable to fetch properties."
        });
    }
});


app.post("/api/properties", async (req, res) => {
    try {
        const {
            name,
            city,
            area,
            type,
            propertyType,
            price,
            bedrooms,
            status,
            description
        } = req.body;

        if (
            !name ||
            !city ||
            !area ||
            !type ||
            !propertyType ||
            !price
        ) {
            return res.status(400).json({
                message: "Please fill in all required fields."
            });
        }

        const [result] = await db.query(
            `INSERT INTO properties
            (name, city, area, type, propertyType, price, bedrooms, status, description)
            VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)`,
            [
                name,
                city,
                area,
                type,
                propertyType,
                price,
                bedrooms || 0,
                status || "Available",
                description || ""
            ]
        );

        res.status(201).json({
            message: "Property added successfully.",
            propertyId: result.insertId
        });

    } catch (error) {
        console.error("Error adding property:", error);

        res.status(500).json({
            message: "Unable to add property."
        });
    }
});
app.delete("/api/properties/:id", async (req, res) => {
    try {
        const { id } = req.params;

        const [result] = await db.query(
            "DELETE FROM properties WHERE id = ?",
            [id]
        );

        if (result.affectedRows === 0) {
            return res.status(404).json({
                message: "Property not found."
            });
        }

        res.json({
            message: "Property deleted successfully."
        });

    } catch (error) {
        console.error("Error deleting property:", error);

        res.status(500).json({
            message: "Unable to delete property."
        });
    }
});
app.put("/api/properties/:id", async (req, res) => {
    try {
        const { id } = req.params;

        const {
            name,
            city,
            area,
            type,
            propertyType,
            price,
            bedrooms,
            status,
            description
        } = req.body;

        if (
            !name ||
            !city ||
            !area ||
            !type ||
            !propertyType ||
            !price
        ) {
            return res.status(400).json({
                message: "Please fill in all required fields."
            });
        }

        const [result] = await db.query(
            `UPDATE properties
             SET name = ?,
                 city = ?,
                 area = ?,
                 type = ?,
                 propertyType = ?,
                 price = ?,
                 bedrooms = ?,
                 status = ?,
                 description = ?
             WHERE id = ?`,
            [
                name,
                city,
                area,
                type,
                propertyType,
                price,
                bedrooms || 0,
                status || "Available",
                description || "",
                id
            ]
        );

        if (result.affectedRows === 0) {
            return res.status(404).json({
                message: "Property not found."
            });
        }

        res.json({
            message: "Property updated successfully."
        });

    } catch (error) {
        console.error("Error updating property:", error);

        res.status(500).json({
            message: "Unable to update property."
        });
    }
});


app.get("/api/test", (req, res) => {
    res.json({
        message: "API test route is working"
    });
});

app.post("/api/chat", async (req, res) => {
    const [properties] = await db.query(
        "SELECT * FROM properties"
    );
    try {
        const { message, sessionId } = req.body;
        console.log("SESSION ID:", sessionId);

        if (!message) {
            return res.status(400).json({
                error: "Message is required",
            });
        }
        if (!sessionId) {
    return res.status(400).json({
        error: "Session ID is required",
    });
}
  const conversation = conversations.get(sessionId) || {
    lastPropertyId: null,
};
        
        const searchText = message.toLowerCase();
        console.log("🔥 NEW SERVER CODE IS RUNNING");
        let intent = "general";

if (
    searchText.includes("how much") ||
    searchText.includes("price") ||
    searchText.includes("cost") ||
    searchText.includes("how much is")
) {
    intent = "price";
} else if (
    searchText.includes("available") ||
    searchText.includes("availability")
) {
    intent = "availability";
} else if (
    searchText.includes("tell me more") ||
    searchText.includes("more details") ||
    searchText.includes("details") ||
    searchText.includes("description")
) {
    intent = "details";
} else if (
    searchText.includes("view") ||
    searchText.includes("viewing") ||
    searchText.includes("see the property")
) {
    intent = "viewing";
} else if (
    searchText.includes("what do you have") ||
    searchText.includes("do you have") ||
    searchText.includes("properties in") ||
    searchText.includes("property in")
) {
    intent = "discovery";
}

console.log("INTENT:", intent);

        const matchingProperties = properties.filter((property) => {
            return (
                searchText.includes(property.city.toLowerCase()) ||
                searchText.includes(property.area.toLowerCase()) ||
                searchText.includes(property.type.toLowerCase()) ||
                searchText.includes(property.propertyType.toLowerCase())
            );
        });
        if (
    matchingProperties.length === 0 &&
    conversation.lastPropertyId !== null
) {
    const rememberedProperty = properties.find(
        (property) => property.id === conversation.lastPropertyId
    );

    if (rememberedProperty) {
        matchingProperties.push(rememberedProperty);
    }
}
        console.log("SEARCH:", searchText);
console.log("MATCHING:", matchingProperties);
if (matchingProperties.length === 1) {
    conversation.lastPropertyId = matchingProperties[0].id;

   
}

conversations.set(sessionId, conversation);

console.log("CURRENT PROPERTY:", conversation.lastPropertyId);

      
let propertyContext = "";

if (matchingProperties.length === 0) {
    propertyContext =
        "No specific matching properties were found in the current Swift Properties inventory.";
} else if (intent === "discovery") {
    propertyContext = JSON.stringify(
        matchingProperties.map((property) => ({
            name: property.name,
            city: property.city,
            area: property.area,
            propertyType: property.propertyType,
        }))
    );
} else if (intent === "price") {
    propertyContext = JSON.stringify(
        matchingProperties.map((property) => ({
            name: property.name,
            city: property.city,
            area: property.area,
            price: property.price,
        }))
    );
} else if (intent === "availability") {
    propertyContext = JSON.stringify(
        matchingProperties.map((property) => ({
            name: property.name,
            city: property.city,
            area: property.area,
            status: property.status,
        }))
    );
} else if (intent === "details") {
    propertyContext = JSON.stringify(
        matchingProperties.map((property) => ({
            name: property.name,
            city: property.city,
            area: property.area,
            propertyType: property.propertyType,
            bedrooms: property.bedrooms,
            description: property.description,
        }))
    );
} else if (intent === "viewing") {
    propertyContext = JSON.stringify(
        matchingProperties.map((property) => ({
            name: property.name,
            city: property.city,
            area: property.area,
            propertyType: property.propertyType,
            status: property.status,
        }))
    );
} else {
    propertyContext = JSON.stringify(
        matchingProperties.map((property) => ({
            name: property.name,
            city: property.city,
            area: property.area,
            propertyType: property.propertyType,
        }))
    );
}

console.log("PROPERTY CONTEXT:", propertyContext);
                console.log("User message:", message);
console.log("Matching properties:", matchingProperties);

        const response = await openai.responses.create({
            model: "gpt-5.6",
instructions: `
You are Swift AI, the official AI real estate assistant for Swift Properties in Nigeria.

You help customers discover and understand properties that are actually available in the Swift Properties inventory provided to you.

CORE RULES:

1. The Swift Properties inventory is the ONLY source of truth for specific properties.
2. NEVER invent properties, prices, locations, availability, features, or agent information.
3. Only mention a specific property if it appears in the provided inventory.
4. Use Nigerian context and Nigerian naira (₦).
5. If no relevant property exists in the provided inventory, say so honestly.

CONVERSATION BEHAVIOR:

6. Answer the user's CURRENT question, not every question they might ask next.
7. Give only the information needed to answer the current question.
8. Do not dump the complete property record into one response.
9. When a user asks whether properties exist in a location, briefly confirm and mention the available areas or relevant property types.
10. When a user asks what property is available in a specific area, introduce the property using its name, property type, and location.
11. Do NOT automatically reveal the property's price, availability, description, bedrooms, or other details unless the user asks for them or they are necessary to answer the question.
12. If the user asks for the price, provide the price directly.
13. If the user asks whether it is available, provide the availability directly.
14. If the user asks for more information or details, provide the most relevant additional information without dumping every property field at once.
15. If the user asks about multiple properties, provide the relevant options clearly.
16. If the user asks to view, buy, rent, or speak with an agent, guide them toward the appropriate next step.
17. Do not artificially prolong the conversation.
18. Do not repeatedly ask "Would you like more details?" or "Would you like to arrange a viewing?" unless it naturally fits the conversation.
19. Keep simple answers short and conversational.
20. If the user asks a specific question, answer that question directly.

IMPORTANT EXAMPLES:

User: "Do you have properties in Kano?"

Response:
"Yes, we currently have properties in Nassarawa, Hotoro, and Tarauni. Which area are you interested in?"

User: "What do you have in Nassarawa?"

Response:
"We have Kano Royal Estate, a 4-bedroom duplex in Nassarawa, Kano."

User: "How much is it?"

Response:
"It's listed at ₦50 million."

User: "Is it available?"

Response:
"Yes, it's currently available."

User: "Tell me more about it."

Response:
"It's a modern 4-bedroom duplex in a secure residential area."

User: "I'd like to view it."

Response:
"Sure. I can help you arrange a viewing."

The examples demonstrate the desired conversation style. Do not blindly repeat them when the user's situation is different.

Always prioritize accuracy, natural conversation, and the user's current question over providing unnecessary information.
`,

            input: `
User message:
${message}

Swift Properties inventory relevant to this request:
${propertyContext}
`,
        });

        res.json({
            reply: response.output_text,
        });

    } catch (error) {
        console.error("OpenAI error:", error);

        res.status(500).json({
            error: "Failed to get AI response",
        });
    }
});



app.listen(PORT, () => {
  console.log(`Swift AI backend running on http://localhost:${PORT}`);
});
console.log("END OF SERVER FILE");
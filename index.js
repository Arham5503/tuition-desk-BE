import app from "./app.js";
import db from "./models/index.js";

db.sequelize.authenticate()
        .then(()=>{console.log('Database connected')
            app.listen(2004,()=>{
                console.log("Server is running on port 2004");
            })
        })
        .catch((err) => console.error('Database connection failed:', err.message));

import Definition from "./model/Definition.js";
import Record from "./model/Record.js";

const seedData = async () => {

    const count = await Definition.countDocuments();

    if (count > 0) {
        console.log("Data already exists");
        return;
    }

    const definition = await Definition.create({
        version_id: "v1",
        active: true,
        columns: [
            { key: "temperature", type: "number", required: true },
            { key: "humidity", type: "number" },
            { key: "status", type: "string" }
        ]
    });

    const records = [];

    for (let i = 0; i < 20; i++) {

        const temp = Math.floor(Math.random() * 15) + 25;
        const hum = Math.floor(Math.random() * 40) + 40;

        let status = "normal";
        if (temp > 35) status = "warning";

        records.push({
            definition_id: definition._id,
            values: [
                { key: "temperature", value: temp },
                { key: "humidity", value: hum },
                { key: "status", value: status }
            ],
            created_date: new Date()
        });

    }

    await Record.insertMany(records);

    console.log("Seed data inserted (20 records)");

};

export default seedData;
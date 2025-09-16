import { ParquetSchema, ParquetWriter, ParquetReader } from "@dsnp/parquetjs";

// Define a Parquet schema
const schema = new ParquetSchema({
  name: { type: "UTF8" },
  age: { type: "INT32" },
  city: { type: "UTF8" },
});

// Write data to Parquet
const writer = await ParquetWriter.openFile(schema, "people.parquet", {});

await writer.appendRow({ name: "Alice", age: 25, city: "London" });
await writer.appendRow({ name: "Bob", age: 30, city: "New York" });
await writer.appendRow({ name: "Charlie", age: 35, city: "San Francisco" });

await writer.close();

// Read data back
const reader = await ParquetReader.openFile("people.parquet");
const cursor = reader.getCursor();

let record;

while ((record = await cursor.next())) {
  console.log(record);
}

await reader.close();

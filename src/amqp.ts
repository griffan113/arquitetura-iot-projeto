import amqplib from "amqplib";

export async function connectToRabbitMQ() {
  try {
    const connection = await amqplib.connect("amqp://localhost");
    console.log("Connected to RabbitMQ");
    return connection;
  } catch (error) {
    console.error("Failed to connect to RabbitMQ:", error);
    throw error;
  }
}

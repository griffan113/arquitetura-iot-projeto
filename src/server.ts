import Fastify from "fastify";

import { connectToRabbitMQ } from "./amqp.ts";
import { generateFakeSensorData } from "./fakeData.ts";

const fastify = Fastify({});

const queue = "iot_events";

const connection = await connectToRabbitMQ();

const channel = await connection.createChannel();
await channel.assertQueue(queue);

fastify.post("/", async function handler(_request, reply) {
  const data = generateFakeSensorData();

  channel.sendToQueue(queue, Buffer.from(JSON.stringify(data)));

  return reply.send(data);
});

try {
  fastify.listen({ port: 3000 }).then(() => {
    console.log("Server is running on http://localhost:3000");
  });
} catch (err) {
  fastify.log.error(err);
  process.exit(1);
}

import Fastify from "fastify";

import { connectToRabbitMQ } from "./amqp.ts";
import { generateFakeSensorData } from "./fakeData.ts";

const fastify = Fastify({});

const queue = "iot_events";

const connection = await connectToRabbitMQ();

const channel = await connection.createChannel();
await channel.assertQueue(queue);

fastify.post("/events/create", async function handler(_request, reply) {
  const data = generateFakeSensorData();

  channel.sendToQueue(queue, Buffer.from(JSON.stringify(data)));

  return reply.send(data);
});

fastify.post("/events/create-bulk", async function handler(_request, reply) {
  const bulkSize = 10;

  const bulkData = Array.from({ length: bulkSize }, () =>
    generateFakeSensorData(),
  );

  bulkData.forEach((data) => {
    channel.sendToQueue(queue, Buffer.from(JSON.stringify(data)));
  });

  return reply.send(bulkData);
});

try {
  fastify.listen({ port: 3000 }).then(() => {
    console.log("Server is running on http://localhost:3000");
  });
} catch (err) {
  fastify.log.error(err);
  process.exit(1);
}

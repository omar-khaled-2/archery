import amqp, { Channel, ChannelModel } from "amqplib";

let connection: ChannelModel | null = null;
let channel: Channel | null = null;

export async function getRabbitChannel(): Promise<Channel> {
  if (channel) return channel;

  if (!connection) {
    connection = await amqp.connect("amqp://localhost");
  }

  channel = await connection.createChannel();
  return channel;
}

import { GlideClient, type PubSubMsg } from "@valkey/valkey-glide";

const addresses = [{
  host: process.env.VALKEY_HOST!,
  port: 6379,
}];

const callback = (message: PubSubMsg, _context: unknown) => {
  console.log(message.channel);
  console.log(message.message);
};

// 1. subscriber
const subscriber = await GlideClient.createClient({
  addresses,
  pubsubSubscriptions: {
    channelsAndPatterns: {},
    callback,
    context: null,
  },
});

await subscriber.subscribe(new Set(["notifications"]), 5000);

const publisher = await GlideClient.createClient({ addresses });

await publisher.publish("hello", "notifications");

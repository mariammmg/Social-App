
import {Redis} from "ioredis";

const client = new Redis("rediss://default:gQAAAAAAAtqEAAIgcDFhOGE5MDNlYzE2NjQ0ZGI1YWY4ZDRiM2UzZGExMDY0OA@delicate-wombat-187012.upstash.io:6379");

client.on("error", (error) => {
  console.log("Redis connection error", error);
});

export async function set(key: string, value: string, ttl: number) {
  return client.set(key, value, "EX", ttl);
}

export async function get(key: string) {
  return client.get(key);
}

export async function deleteKey(key: string) {
  return client.del(key);
}
export async function getMembers(key: string) {
  return  client.smembers(key);
}

export async function addMembers(key: string, members: string[]) {
  return await client.sadd(key, members);
}

export async function setExpiry(key: string, seconds: number) {
  return await client.expire(key, seconds);
}
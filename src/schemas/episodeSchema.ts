import { z } from "zod";

export const hostNameSchema = z.union([z.literal("Lorena"), z.literal("Yan")]);

export const segmentTypeSchema = z.union([
  z.literal("intro"),
  z.literal("situation"),
  z.literal("dialogue"),
  z.literal("explanation"),
  z.literal("expressions"),
  z.literal("funny"),
  z.literal("recap"),
  z.literal("closing"),
]);

export const hostProfileSchema = z.object({
  name: hostNameSchema,
  role: z.string().min(1),
  style: z.string().min(1),
});

export const segmentSchema = z.object({
  type: segmentTypeSchema,
  speaker: hostNameSchema,
  text: z.string().min(1),
});

export const episodeSchema = z.object({
  id: z.string().min(1),
  title: z.string().min(1),
  level: z.literal("A2-B1"),
  topic: z.string().min(1),
  hosts: z.array(hostProfileSchema).min(2),
  vocabulary: z.array(z.string().min(1)).min(1),
  segments: z.array(segmentSchema).min(1),
});

export type EpisodeSchema = z.infer<typeof episodeSchema>;

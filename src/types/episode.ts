export type HostName = "Lorena" | "Yan";

export type SegmentType =
  | "intro"
  | "situation"
  | "dialogue"
  | "explanation"
  | "expressions"
  | "funny"
  | "recap"
  | "closing";

export interface Segment {
  type: SegmentType;
  speaker: HostName;
  text: string;
}

export interface HostProfile {
  name: HostName;
  role: string;
  style: string;
}

export interface Episode {
  id: string;
  title: string;
  level: "A2-B1";
  topic: string;
  hosts: HostProfile[];
  vocabulary: string[];
  segments: Segment[];
}

// Playhead time controls delivery; acoustic intervals control ownership.
export class Replay {
  constructor(session, createMatcher) {
    this.turns = session.segments.map((s, i) => ({ ...s, id: String(i) }));
    this.match = createMatcher(
      this.turns.map((s) => ({
        id: s.id,
        start_ms: s.startMs,
        end_ms: s.endMs,
        text: s.text,
      })),
    );
    this.packets = [...session.packets].sort((a, b) => a.atMs - b.atMs);
    this.attachments = new Map();
    this.cursor = 0;
    this.time = 0;
  }

  seek(time) {
    let changed = false;
    if (time < this.time) {
      this.cursor = 0;
      this.attachments.clear();
      changed = true;
    }
    this.time = time;
    while (
      this.cursor < this.packets.length &&
      this.packets[this.cursor].atMs <= time
    ) {
      const packet = this.packets[this.cursor++];
      const match = this.match(packet.startMs, packet.endMs);
      this.attachments.delete(packet.id);
      if (match && packet.text.trim())
        this.attachments.set(packet.id, {
          ...packet,
          ...match,
          packetId: packet.id,
        });
      changed = true;
    }
    return changed;
  }

  snapshot() {
    const byTurn = new Map();
    for (const part of this.attachments.values()) {
      if (!byTurn.has(part.id)) byTurn.set(part.id, []);
      byTurn.get(part.id).push(part);
    }
    return this.turns.map((turn) => {
      const parts = byTurn.get(turn.id) ?? [];
      parts.sort(
        (a, b) =>
          a.startMs - b.startMs || a.endMs - b.endMs || a.packetId - b.packetId,
      );
      return {
        ...turn,
        translation: parts.map((p) => p.text).join('\n') || null,
        needsReview: parts.some((p) => p.needsReview),
      };
    });
  }

  get next() {
    return this.packets[this.cursor]?.atMs;
  }
}

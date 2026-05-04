import { UniqueIdentifier } from '@dnd-kit/core';

export const DROP_ID_PREFIX = 'kanban-col:';

export type KanbanDropPayload = { columnKey: string; swimlaneKey?: string };

export const buildDropId = (columnKey: string, swimlaneKey?: string): string => {
  const payload: KanbanDropPayload | string =
    swimlaneKey != null && swimlaneKey !== ''
      ? { columnKey, swimlaneKey }
      : columnKey;
  const encoded =
    typeof payload === 'string'
      ? encodeURIComponent(payload)
      : encodeURIComponent(JSON.stringify(payload));
  return `${DROP_ID_PREFIX}${encoded}`;
};

export const parseDropId = (id: UniqueIdentifier): KanbanDropPayload | null => {
  const s = String(id);
  if (!s.startsWith(DROP_ID_PREFIX)) return null;
  const raw = decodeURIComponent(s.slice(DROP_ID_PREFIX.length));
  try {
    const parsed = JSON.parse(raw) as { columnKey?: string; swimlaneKey?: string };
    if (parsed && typeof parsed.columnKey === 'string') {
      return {
        columnKey: parsed.columnKey,
        swimlaneKey:
          typeof parsed.swimlaneKey === 'string' ? parsed.swimlaneKey : undefined,
      };
    }
  } catch {
    // legacy: column-only payload
  }
  return { columnKey: raw };
};

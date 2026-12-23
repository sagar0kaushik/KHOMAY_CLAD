export interface Owner {
  id: string;
  name: string;
  role: string;
  badge: string;
  priorityOrder: number;
  focusArea: string;
  consultationMsg: string;
  consultLink: string;
}

export const owners: Owner[] = [
  {
    id: 'mayank',
    name: 'Mayank Khurana',
    role: 'Partner & Studio Principal',
    badge: 'LEADERSHIP // 01',
    priorityOrder: 1,
    focusArea: 'Metal Architecture Facades & Pan-India WPC Systems',
    consultationMsg:
      'Strategic elevation consultation on parametric metal facades, advanced kinetic surfaces, and Pan-India exterior envelope projects.',
    consultLink: '/send-a-drawing',
  },
  {
    id: 'khusvendra',
    name: 'Khusvendra Sharma',
    role: 'Partner & Studio Principal',
    badge: 'LEADERSHIP // 02',
    priorityOrder: 2,
    focusArea: 'ACP Elevation Engineering (Delhi NCR) & Technical Cladding',
    consultationMsg:
      'Technical consultation on high-precision ACP cassette fabrication, Delhi NCR elevation execution, and compact exterior rainscreens.',
    consultLink: '/send-a-drawing',
  },
];

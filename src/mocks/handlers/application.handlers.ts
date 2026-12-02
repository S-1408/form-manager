import { delay, http, HttpResponse } from 'msw';
import type { Application, NewApplication } from '../../types/application';
import { API_URL } from '../../api/config';
const seed: Application[] = [
  { id: 1, name: 'Asha Rao', email: 'asha@example.com', role: 'Frontend Developer', status: 'Approved', skills: ['React', 'TypeScript'] },
  { id: 2, name: 'Ravi Kumar', email: 'ravi@example.com', role: 'Backend Developer', status: 'Pending', skills: ['Python', 'Django'] },
];

let db: Application[] = [...seed];
let nextId = 3;

// Call this in tests so one test's data doesn't leak into the next
export const resetDb = () => {
  db = [...seed];
  nextId = 3;
};

export const applicationHandlers = [
   http.get(`${API_URL}/applications`, async () => {
    await delay(300);
    return HttpResponse.json(db);
  }),

  http.post(`${API_URL}/applications`, async ({ request }) => {
    const body = (await request.json()) as NewApplication;
    const created: Application = { ...body, id: nextId++, status: 'Pending' };
    db = [created, ...db];
    return HttpResponse.json(created, { status: 201 });
  }),

  http.delete(`${API_URL}/applications/:id`, ({ params }) => {
    db = db.filter((a) => a.id !== Number(params.id));
    return new HttpResponse(null, { status: 204 });
  }),
];
import { delay, HttpResponse, http } from 'msw';

export type ProfileResponse = {
  email: string;
  id: string;
  name: string;
  project: string;
};

export type ProfileErrorResponse = {
  error: {
    code: 'PROFILE_UNAVAILABLE';
    message: string;
  };
};

const profile: ProfileResponse = {
  email: 'ada@example.com',
  id: 'profile_ada',
  name: 'Ada Lovelace',
  project: 'analytical-engine'
};

export const handlers = [
  http.get('/api/search', ({ request }) => {
    const query =
      new URL(request.url).searchParams.get('q')?.trim().toLowerCase() ?? '';
    const projects = [
      'Deck Builder',
      'Route Planner',
      'Invoice Studio',
      'Recipe Index',
      'Launch Checklist'
    ];
    return HttpResponse.json(
      query
        ? projects.filter((project) => project.toLowerCase().includes(query))
        : []
    );
  }),
  http.get('/api/profile', async ({ request }) => {
    const url = new URL(request.url);

    await delay(100);

    if (url.searchParams.get('fail') === 'true') {
      return HttpResponse.json(
        {
          error: {
            code: 'PROFILE_UNAVAILABLE',
            message: 'Could not load profile'
          }
        },
        { status: 500 }
      );
    }

    return HttpResponse.json(profile);
  })
];

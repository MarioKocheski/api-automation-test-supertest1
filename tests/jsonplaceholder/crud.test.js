const request = require ('supertest');

const BASE_URL = ('https://jsonplaceholder.typicode.com/');

describe('Api crud operations', () => {

  let api;

   beforeAll (() => {
    api = request (BASE_URL);
   });

   test ('GET request from api: ', async () => {
    const response = await api.get('/users/2');
    expect(response.status).toBe(200);
    expect(response.body.name).toBeDefined();
    console.log('Retrieve user name frome api: ',response.body.name);
   });

   test ('Create user with POST ', async () => {
    const newPost = {
      title: 'Game of Thrones',
      body: 'Made by GRRM',
      userId: 1,
    };

    const response = await api.post('/posts/').send(newPost);
    expect(response.status).toBe(201);
    expect(response.body).toEqual({
      title: 'Game of Thrones',
      body: 'Made by GRRM',
      userId: 1,
      id: 101
    })

    expect(response.body.id).toBeDefined();
  });

  test ('PUT updating /posts/1 ', async () => {
    const updateData = {
      id: 1,
      title: 'Updated Title',
      body: 'updated body content',
      userId: 1,
    };
    const response = await api.put('/posts/1').send(updateData);
    expect(response.status).toBe(200);
    expect(response.body.title).toBe('Updated Title');
  });

  test('Delete request with Supertest', async () => {
    const response = await api.delete('/posts/1'); 
    expect(response.status).toBe(200);
  });

  test('Error GET request for a non existing user', async () => {
    const response = await api.get('/users/99999'); 
    console.log('status code:', response.status);
    console.log('response body:', response.body);
    expect(response.status).toBe(404);
  });
});
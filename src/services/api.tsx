import type { BlogPost } from '../types/Blog';

const BASE_URL = 'https://elatingknife-us.backendless.app/api/data/articles';

export const blogService = {

  getAllPosts: (): Promise<BlogPost[]> => 
    fetch(BASE_URL).then(res => res.json()),
  

  getPostById: (id: string): Promise<BlogPost> => 
    fetch(`${BASE_URL}/${id}`).then(res => res.json()),
  

  createPost: async (post: BlogPost) => {
  const response = await fetch(BASE_URL, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(post)
  });
  
  if (!response.ok) {
    const errorData = await response.json();
    console.error("Backendless Error:", errorData); 
    throw new Error(errorData.message || "Gagal membuat postingan");
  }
  
  return response.json();
},
 
  updatePost: (id: string, post: BlogPost) => 
    fetch(`${BASE_URL}/${id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(post)
    }).then(res => res.json()),
  

  deletePost: (id: string) => 
    fetch(`${BASE_URL}/${id}`, { method: 'DELETE' }).then(res => res.json())
};
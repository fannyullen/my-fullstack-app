export interface Post {
  id: number;
  content: string;
  created: string;
  user: {
    id: number;
    username: string;
  };
}

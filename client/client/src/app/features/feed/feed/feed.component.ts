import { Component, OnInit } from '@angular/core';
import { PostsService } from '../posts.service';
import { Post } from '../../../shared/Models/post.model';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
  imports: [FormsModule, CommonModule],
  selector: 'app-feed',
  templateUrl: './feed.component.html'
})
export class FeedComponent implements OnInit {

  posts: Post[] = [];
  newPost = '';

  constructor(private postsService: PostsService) {}

  ngOnInit(): void {
    this.loadFeed();
  }

  loadFeed() {
    this.postsService.getFeed().subscribe(posts => {
      this.posts = posts;
    });
  }

  createPost() {
    if (!this.newPost.trim()) return;

    this.postsService.createPost(this.newPost).subscribe(() => {
      this.newPost = '';
      this.loadFeed();
    });
  }

  deletePost(id: number) {
    this.postsService.deletePost(id).subscribe(() => {
      this.loadFeed();
    });
  }
}

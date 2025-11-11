import { Component, Signal } from '@angular/core';
import { PostsService } from '../posts.service';

@Component({
  selector: 'app-componente2',
  standalone: true,
  imports: [],
  templateUrl: './componente2.component.html',
  styleUrl: './componente2.component.css'
})
export class Componente2Component {
  posts: Signal<any>;

  constructor(private postsService: PostsService) {
    this.posts = this.postsService.post;
  }
}

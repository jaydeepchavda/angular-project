import { Component, computed, inject, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { PostService } from '../services/post';
import { incidentPost } from '../../interfaces/IncidentPost';

@Component({
  selector: 'app-incident-reports',
  imports: [ReactiveFormsModule],
  templateUrl: './incident-reports.html',
  styleUrl: './incident-reports.css',
})
export class IncidentReports {
  private fb = inject(FormBuilder)
  private postService = inject(PostService)
  // filteredPosts = signal(incidentPost[])([])

  allPosts = signal<incidentPost[]>([])

  searchTerm = signal<string>('')

  filteredPosts = computed(() => {
    const term = this.searchTerm().toLowerCase();
    if (!term) return this.allPosts();

    return this.allPosts().filter(p =>
      p.title.toLowerCase().includes(term) ||
      p.tags.some(tag => tag.toLowerCase().includes(term))
    );
  });
  postForm = this.fb.group({
    title: [''],
    body: [''],
    tag: ['', Validators.required],
  })
  ngOnInit() {
    this.postService.getAllPosts().subscribe({
      next: (data) => {
        this.allPosts.set(data.posts);
        console.log("Posts loaded into signal :", data.posts)
      },
      error: (err) => {
        console.log('failed to load posts', err)
      }
    })

  }
  onSearch(event: any) {
    const search = event.target as HTMLInputElement
    this.searchTerm.set(search.value)
  }
  onCreatePost() {
    if (this.postForm.valid) {

      const formValue = this.postForm.value;
      const newPostData = {
        title: formValue.title,
        body: formValue.body,
        userId: 1,
        tags: [formValue.tag]
      };

      this.postService.createNewPosts(newPostData).subscribe({
        next: (data) => {
          this.allPosts.update(currentPosts => [data, ...currentPosts]);
          alert("New Incident Reported Successfully!");
          this.postForm.reset({ tag: '' });
        },
        error: (err) => {
          console.error("Error creating post:", err);
          alert("Failed to create post. Check console.");
        }
      });
    } else {
      alert("Please fill all required fields correctly.");
    }
  }
  onDeletePost(id: number) {

  }

  onLike(post: any) {

  }
}

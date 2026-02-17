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
  postForm= this.fb.group({
    title:[''],
    body:[''],
     tag: ['', Validators.required],
  })
  ngOnInit(){
    this.postService.getAllPosts().subscribe({
      next: (data) =>{
        this.allPosts.set(data.posts);
        console.log("Posts loaded into signal :", data.posts)
      },
      error: (err)=>{
        console.log('failed to load posts', err)
      }
    })
    
  }
  onSearch(event: any){
    const search = event.target as HTMLInputElement
    this.searchTerm.set(search.value)
  }
  onCreatePost(){

  }
  onDeletePost(id: number){

  }
  onLike(post : any){

  }
}

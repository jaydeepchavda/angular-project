import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { incidentPostResponse } from '../../interfaces/IncidentPost';

@Injectable({
  providedIn: 'root',
})
export class PostService {
  private http = inject(HttpClient);
  private url = 'https://dummyjson.com/';

  getAllPosts():Observable<incidentPostResponse>{
    return this.http.get<incidentPostResponse>(`${this.url}/posts`)
  }
  

}

import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { incidentPost, incidentPostResponse, incidentCreatePost as post} from '../../interfaces/IncidentPost';

@Injectable({
  providedIn: 'root',
})
export class PostService {
  private http = inject(HttpClient);
  private url = 'https://dummyjson.com/';

  getAllPosts():Observable<incidentPostResponse>{
    return this.http.get<incidentPostResponse>(`${this.url}/posts`)
  }

  createNewPosts(postRequest: any): Observable<incidentPost>{
    return this.http.post<incidentPost>(`${this.url}/posts/add`, postRequest);
  }

}

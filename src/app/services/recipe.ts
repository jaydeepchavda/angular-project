import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { RecipeResponse } from '../../interfaces/recipe';

@Injectable({
  providedIn: 'root',
})
export class recipeService {
  private http = inject(HttpClient)

  getAllRecipes():Observable<RecipeResponse>{
    return this.http.get<RecipeResponse>('https://dummyjson.com/recipes');
  }
}

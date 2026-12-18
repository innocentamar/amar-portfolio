import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { catchError, map, Observable, of } from 'rxjs';

export interface GitHubRepo {
  name: string;
  description: string;
  html_url: string;
  language: string;
  stargazers_count: number;
  updated_at: string;
}

@Injectable({
  providedIn: 'root'
})
export class GithubService {
  private readonly apiUrl =
    'https://api.github.com/users/innocentamar/repos?sort=updated&per_page=6';

  constructor(private http: HttpClient) {}

  getRepos(): Observable<GitHubRepo[]> {
    return this.http.get<GitHubRepo[]>(this.apiUrl).pipe(
      map((repos) =>
        (repos || [])
          .filter((r) => !r.name.startsWith('.'))
          .slice(0, 4)
      ),
      catchError(() => of([]))
    );
  }
}

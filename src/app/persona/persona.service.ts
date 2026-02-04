import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { PersonaRequest, PersonaResponse } from './persona.model';

@Injectable({
  providedIn: 'root',
})
export class PersonaService {
  private http = inject(HttpClient);
  private apiUrl = 'http://localhost:8080/api/v1/personas';

  getAllPersonas(): Observable<PersonaResponse[]> {
    return this.http.get<PersonaResponse[]>(this.apiUrl);
  }

  savePersona(persona: PersonaRequest): Observable<PersonaResponse> {
    return this.http.post<PersonaResponse>(this.apiUrl, persona);
  }

}

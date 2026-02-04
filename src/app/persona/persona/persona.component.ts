import { Component, inject, OnInit, ChangeDetectorRef} from '@angular/core';
import { PersonaService } from '../persona.service';
import { PersonaRequest, PersonaResponse } from '../persona.model';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, Validators, FormBuilder } from '@angular/forms';
import {MatTableModule} from '@angular/material/table';


@Component({
  selector: 'app-persona',
  imports: [ReactiveFormsModule, CommonModule, MatTableModule],
  templateUrl: './persona.component.html',
  styleUrl: './persona.component.scss',
})
export class PersonaComponent implements OnInit {
  private personaService = inject(PersonaService);
  private fb = inject(FormBuilder);
  private cdr = inject(ChangeDetectorRef);

  personas: PersonaResponse[] = [];

  displayedColumns: string[] = ['id', 'nombre', 'email'];

  personaForm = this.fb.nonNullable.group({
    nombre: ['', Validators.required],
    email: ['', [Validators.required, Validators.email]],
  });

  ngOnInit(): void {
      this.loadPersonas();
  }

  loadPersonas(): void {
    this.personaService.getAllPersonas().subscribe({
      next: (data) => {
        this.personas = data;
        this.cdr.detectChanges();
      },
      error: (error) => {
        console.error('Error fetching personas:', error);
      }
    });
  }

  onSubmit(): void {
    if (this.personaForm.valid) {
      const newPersona: PersonaRequest = this.personaForm.value as PersonaRequest;
      this.personaService.savePersona(newPersona).subscribe({
        next: (savedPersona) => {
          this.personas.push(savedPersona);
          this.personaForm.reset();
        },
        error: (error) => {
          console.error('Error saving persona:', error);
        }
      });
    }
  }

}

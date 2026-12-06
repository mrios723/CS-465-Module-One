import { Component, Input, Output, EventEmitter } from '@angular/core';
import { Trip } from '../models/trip';
import { TripData } from '../services/trip-data';

@Component({
  selector: 'app-trip-card',
  standalone: false,
  templateUrl: './trip-card.html',
  styleUrl: './trip-card.css'
})
export class TripCard {
  @Input({ required: true }) trip!: Trip;
  @Output() tripDeleted = new EventEmitter<string>();

  constructor(private tripData: TripData) {}

  deleteTrip(): void {
    if (confirm('Are you sure you want to delete this trip?')) {
      this.tripData.deleteTrip(this.trip.code).subscribe({
        next: () => {
          this.tripDeleted.emit(this.trip.code);
        },
        error: (err) => {
          console.error(err);
          alert('Unable to delete trip.');
        }
      });
    }
  }
}
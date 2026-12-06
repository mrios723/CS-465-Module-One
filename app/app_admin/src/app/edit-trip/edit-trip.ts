import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { Trip } from '../models/trip';
import { TripData } from '../services/trip-data';

@Component({
  selector: 'app-edit-trip',
  standalone: false,
  templateUrl: './edit-trip.html',
  styleUrl: './edit-trip.css'
})
export class EditTrip implements OnInit {

  trip!: Trip;
  message = '';

  constructor(
    private tripData: TripData,
    private route: ActivatedRoute,
    private router: Router
  ) {}

  ngOnInit(): void {
    const code = this.route.snapshot.paramMap.get('code');

    if (code) {
      this.tripData.getTrip(code).subscribe({
        next: (data) => {
          this.trip = data;
          this.trip.start = this.trip.start.substring(0, 10);
        },
        error: (error) => {
          console.error(error);
          this.message = 'Unable to retrieve trip.';
        }
      });
    }
  }

  onSubmit(): void {
    this.tripData.updateTrip(this.trip).subscribe({
      next: () => {
        this.router.navigate(['/']);
      },
      error: (error) => {
        console.error(error);
        this.message = 'Unable to update trip.';
      }
    });
  }
}
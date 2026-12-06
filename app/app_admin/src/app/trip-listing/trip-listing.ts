import { Component, OnInit } from '@angular/core';
import { Trip } from '../models/trip';
import { TripData } from '../services/trip-data';

@Component({
  selector: 'app-trip-listing',
  standalone: false,
  templateUrl: './trip-listing.html',
  styleUrl: './trip-listing.css'
})
export class TripListing implements OnInit {

  trips: Trip[] = [];
  message = '';

  constructor(private tripData: TripData) {}

  ngOnInit(): void {
    this.tripData.getTrips().subscribe({
      next: (data) => {
        this.trips = data;
      },
      error: (error) => {
        console.error(error);
        this.message = 'Unable to retrieve trips.';
      }
    });
  }
  onTripDeleted(code: string): void {
    this.trips = this.trips.filter(trip => trip.code !== code);
  }
}
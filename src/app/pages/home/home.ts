import { Component, inject, signal } from '@angular/core';
import { Activity } from '../../model/activity';
import { ActivitiesService } from '../../services/activities-service';
import { OnInit } from '@angular/core';
import { catchError } from 'rxjs/operators';
import { ActivityCard } from '../../activity/activity-card/activity-card';
import { SlicePipe } from '@angular/common';


@Component({
  selector: 'app-home',
  imports: [ActivityCard, SlicePipe],
  templateUrl: './home.html',
  styleUrl: './home.css',
})
export class Home implements OnInit {
  apiService = inject(ActivitiesService);
  activities = signal<Activity[]>([]);
  cardCount = signal<number>(0);

  ngOnInit(): void {
    this.apiService
      .getActivities()
      .pipe(
        catchError((error) => {
          console.error('Error fetching activities:', error);
          throw error;
        })
      )
      .subscribe((activities) => {
        this.activities.set(activities);
      });

      this.updateActivityCardCount();
      window.addEventListener('resize', () => this.updateActivityCardCount());
      

  }
  updateActivityCardCount(): void {
    const width = window.innerWidth;

    if (width < 800) this.cardCount.set(1);
    else if (width >= 800 && width < 1200) this.cardCount.set(2);
    else if (width >= 1200 && width < 1500) this.cardCount.set(3);
    else if (width >= 1500 && width < 1800) this.cardCount.set(4);
    else this.cardCount.set(5);

  }
   ngOnDestroy(): void {}
}

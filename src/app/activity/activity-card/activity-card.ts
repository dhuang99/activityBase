import { Component,Input } from '@angular/core';

@Component({
  selector: 'app-activity-card',
  imports: [],
  templateUrl: './activity-card.html',
  styleUrl: './activity-card.css',
})
export class ActivityCard {
  @Input() name!: string;
  @Input() description!: string;
  @Input() imageUrl!: string;
}

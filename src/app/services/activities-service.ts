import { inject, Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Activity } from '../model/activity';

@Injectable({
  providedIn: 'root',
})
export class ActivitiesService {
  
  http = inject(HttpClient);

  getActivities() {
    const url = 'http://localhost:3000/';
    return this.http.get<Activity[]>(url+'activities');
  }
}

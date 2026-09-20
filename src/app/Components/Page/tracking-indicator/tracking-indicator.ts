import { Component, input } from '@angular/core';
import { SD_Status } from '../../../../Utility/SD';

@Component({
  selector: 'app-tracking-indicator',
  imports: [],
  templateUrl: './tracking-indicator.html',
  styleUrl: './tracking-indicator.css'
})
export class TrackingIndicator {

  orderStatus = input<string>('');

  SD_Status = SD_Status;
}
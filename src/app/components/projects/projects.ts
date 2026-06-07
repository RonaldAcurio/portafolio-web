import { Component } from '@angular/core';

@Component({
  selector: 'app-projects',
  standalone:true,
  imports: [],
  templateUrl: './projects.html',
  styleUrl: './projects.css',
})
export class Projects {

  public isLightboxOpen:boolean=false;

  openLightbox(){
    this.isLightboxOpen=true;
  }

  closeLightbox(){
    this.isLightboxOpen=false;
  }

}

import { Component, HostListener } from '@angular/core';

@Component({
  selector: 'app-projects',
  standalone: true,
  imports: [],
  templateUrl: './projects.html',
  styleUrl: './projects.css',
})
export class Projects {
  public activeLightboxSrc: string | null = null;
  public activeLightboxAlt: string = 'Vista ampliada del proyecto';

  openLightbox(imgSrc: string, altText: string = 'Vista ampliada del proyecto'): void {
    this.activeLightboxSrc = imgSrc;
    this.activeLightboxAlt = altText;
  }

  closeLightbox(): void {
    this.activeLightboxSrc = null;
  }

  @HostListener('document:keydown.escape')
  onEscapeKey(): void {
    if (this.activeLightboxSrc) {
      this.closeLightbox();
    }
  }
}

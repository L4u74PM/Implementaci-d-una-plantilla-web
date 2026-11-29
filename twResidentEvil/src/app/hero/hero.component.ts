import { AfterViewInit, Component, ElementRef, OnDestroy, ViewChild } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  standalone: true,
  imports: [RouterLink],
  selector: 'app-hero',
  styles: ``,
  templateUrl: './hero.component.html',
})
export class HeroComponent implements AfterViewInit, OnDestroy {
  @ViewChild('trailer') private trailer!: ElementRef<HTMLVideoElement>;
  private videoObserver?: IntersectionObserver;

  ngAfterViewInit(): void {
    const video = this.trailer.nativeElement;
    const loadSources = () => {
      for (const source of video.querySelectorAll<HTMLSourceElement>('source[data-src]')) {
        const sourceUrl = source.getAttribute('data-src');
        if (sourceUrl) {
          source.src = sourceUrl;
        }
      }

      video.load();
    };

    if (typeof IntersectionObserver === 'undefined') {
      loadSources();
      return;
    }

    this.videoObserver = new IntersectionObserver((entries) => {
      if (entries.some((entry) => entry.isIntersecting)) {
        loadSources();
        this.videoObserver?.disconnect();
        this.videoObserver = undefined;
      }
    }, { rootMargin: '200px 0px' });
    this.videoObserver.observe(video);
  }

  ngOnDestroy(): void {
    this.videoObserver?.disconnect();
  }
}

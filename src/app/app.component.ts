import { Component, DestroyRef, ElementRef, HostListener, ViewChild, inject, signal } from '@angular/core';
import { CommonModule, Location } from '@angular/common';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { NavigationEnd, Router, RouterModule, RouterOutlet } from '@angular/router';
import { filter } from 'rxjs';
import { SobreBienvenidaComponent } from './components/sobre-bienvenida/sobre-bienvenida.component';

/** Ancho máximo (px) del layout móvil compacto. Debe coincidir con $bp-compacto del scss. */
const BP_MOVIL_COMPACTO = 768;

const esRutaRsvp = (url: string): boolean =>
  url.split(/[?#]/)[0].replace(/\/+$/, '') === '/rsvp';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, RouterModule, RouterOutlet, SobreBienvenidaComponent],
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.scss']
})
export class AppComponent {
  private readonly router = inject(Router);
  private readonly location = inject(Location);

  @ViewChild('nav') private nav?: ElementRef<HTMLElement>;
  @ViewChild('menuBtn') private menuBtn?: ElementRef<HTMLButtonElement>;
  @ViewChild('main') private main?: ElementRef<HTMLElement>;

  readonly menuAbierto = signal(false);
  /** true en /rsvp: allí se oculta el CTA inferior. Se inicializa con la URL real (entrada directa). */
  readonly enRsvp = signal(esRutaRsvp(this.location.path()));

  constructor() {
    this.router.events
      .pipe(
        filter((e): e is NavigationEnd => e instanceof NavigationEnd),
        takeUntilDestroyed()
      )
      .subscribe(e => {
        const estabaAbierto = this.menuAbierto();
        this.menuAbierto.set(false);
        this.enRsvp.set(esRutaRsvp(e.urlAfterRedirects));
        this.irArribaEnMovil();
        // Tras elegir una opción el foco estaba en un enlace que ya se oculta: lo llevamos al contenido.
        if (estabaAbierto) this.main?.nativeElement.focus({ preventScroll: true });
      });
  }

  toggleMenu(): void {
    this.menuAbierto.update(v => !v);
  }

  cerrarMenu(devolverFoco = false): void {
    if (!this.menuAbierto()) return;
    this.menuAbierto.set(false);
    if (devolverFoco) this.menuBtn?.nativeElement.focus();
  }

  @HostListener('document:keydown.escape')
  onEscape(): void {
    this.cerrarMenu(true);
  }

  /** Si el foco (teclado) sale de la barra mientras el panel está abierto, se cierra. */
  @HostListener('document:focusin', ['$event'])
  onFocusIn(e: FocusEvent): void {
    if (!this.menuAbierto()) return;
    const nav = this.nav?.nativeElement;
    if (nav && e.target instanceof Node && !nav.contains(e.target)) this.menuAbierto.set(false);
  }

  /**
   * En móvil cada página nueva empieza arriba: sin esto se conserva el scroll de la anterior
   * y el título de la sección quedaría fuera de pantalla. Salto instantáneo (respeta reduced-motion).
   */
  private irArribaEnMovil(): void {
    if (typeof window === 'undefined') return;
    if (window.matchMedia(`(max-width: ${BP_MOVIL_COMPACTO}px)`).matches) {
      window.scrollTo({ top: 0, left: 0, behavior: 'instant' as ScrollBehavior });
    }
  }
}

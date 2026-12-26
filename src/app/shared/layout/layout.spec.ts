import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { ThemeService } from '../../services/theme.service';
import { LayoutComponent } from './layout';

describe('LayoutComponent', () => {
  let fixture: ComponentFixture<LayoutComponent>;
  let themeService: ThemeService;

  beforeEach(async () => {
    localStorage.clear();
    document.body.classList.remove('dark-theme');

    await TestBed.configureTestingModule({
      imports: [LayoutComponent],
      providers: [provideRouter([])],
    }).compileComponents();

    themeService = TestBed.inject(ThemeService);
    themeService.initTheme();

    fixture = TestBed.createComponent(LayoutComponent);
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(fixture.componentInstance).toBeTruthy();
  });

  it('should toggle theme icon between dark_mode and light_mode', () => {
    const getThemeIconText = () => {
      const buttons = Array.from(
        fixture.nativeElement.querySelectorAll('mat-toolbar button'),
      ) as HTMLButtonElement[];
      const themeButton = buttons[buttons.length - 1];
      return themeButton.querySelector('mat-icon')?.textContent?.trim();
    };

    expect(getThemeIconText()).toBe('dark_mode');

    themeService.toggleTheme();
    fixture.detectChanges();

    expect(getThemeIconText()).toBe('light_mode');
  });
});

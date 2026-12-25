import { ComponentFixture, TestBed } from '@angular/core/testing';
import { Hero3dCanvasComponent } from './hero-3d-canvas.component';

describe('Hero3dCanvasComponent', () => {
  let component: Hero3dCanvasComponent;
  let fixture: ComponentFixture<Hero3dCanvasComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [Hero3dCanvasComponent]
    }).compileComponents();

    fixture = TestBed.createComponent(Hero3dCanvasComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create and render canvas element', () => {
    expect(component).toBeTruthy();
    const canvas = fixture.nativeElement.querySelector('canvas.hero-3d-canvas');
    expect(canvas).toBeTruthy();
  });
});

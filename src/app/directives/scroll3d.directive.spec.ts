import { Component } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { Scroll3dCoordinatorService, Scroll3dDirective } from './scroll3d.directive';

@Component({
  template: `<div class="test-card" appScroll3d [scroll3dIndex]="1" [scroll3dMaxTilt]="12">Card</div>`
})
class TestHostComponent {}

describe('Scroll3dDirective', () => {
  let fixture: ComponentFixture<TestHostComponent>;
  let coordinator: Scroll3dCoordinatorService;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [TestHostComponent, Scroll3dDirective]
    }).compileComponents();

    coordinator = TestBed.inject(Scroll3dCoordinatorService);
    fixture = TestBed.createComponent(TestHostComponent);
    fixture.detectChanges();
  });

  it('should apply preserve-3d styles and compute scroll 3D transform', () => {
    const card: HTMLElement = fixture.nativeElement.querySelector('.test-card');
    expect(card).toBeTruthy();
    expect(card.style.transformStyle).toBe('preserve-3d');

    coordinator.updateAll();
    expect(card.style.transform).toContain('perspective(1100px)');
  });
});

import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ProdductsComponent } from './prodducts.component';

describe('ProdductsComponent', () => {
  let component: ProdductsComponent;
  let fixture: ComponentFixture<ProdductsComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ProdductsComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ProdductsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

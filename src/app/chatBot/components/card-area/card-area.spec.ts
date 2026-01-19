import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CardArea } from './card-area';

describe('CardArea', () => {
  let component: CardArea;
  let fixture: ComponentFixture<CardArea>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CardArea]
    })
    .compileComponents();

    fixture = TestBed.createComponent(CardArea);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

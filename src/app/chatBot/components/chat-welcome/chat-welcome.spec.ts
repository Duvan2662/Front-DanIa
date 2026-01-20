import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ChatWelcome } from './chat-welcome';

describe('ChatWelcome', () => {
  let component: ChatWelcome;
  let fixture: ComponentFixture<ChatWelcome>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ChatWelcome]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ChatWelcome);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

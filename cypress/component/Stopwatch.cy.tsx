import Stopwatch from '@/components/stopwatch/Stopwatch';

describe('Stopwatch Component', () => {
  beforeEach(() => {
    cy.mount(<Stopwatch />);
  });

  it('should render initial state with 00:00:00 display', () => {
    cy.get('[data-testid="stopwatch-display"]').should('contain.text', '00');
    cy.get('[data-testid="start-button"]').should('be.visible').and('contain.text', 'Start');
    cy.get('[data-testid="reset-button"]').should('be.visible').and('be.disabled');
  });

  it('should start the stopwatch when clicking start', () => {
    cy.get('[data-testid="start-button"]').click();

    cy.get('[data-testid="pause-button"]').should('be.visible');
    cy.get('[data-testid="lap-button"]').should('be.visible');

    cy.wait(200);

    cy.get('[data-testid="stopwatch-display"]').should('not.contain.text', '00:00:00');
  });

  it('should pause and resume the stopwatch', () => {
    cy.get('[data-testid="start-button"]').click();
    cy.wait(200);

    cy.get('[data-testid="pause-button"]').click();
    cy.get('[data-testid="start-button"]').should('contain.text', 'Resume');

    cy.get('[data-testid="stopwatch-display"]')
      .invoke('text')
      .then((pausedText) => {
        cy.wait(200);
        cy.get('[data-testid="stopwatch-display"]').invoke('text').should('eq', pausedText);
      });

    cy.get('[data-testid="start-button"]').click();
    cy.get('[data-testid="pause-button"]').should('be.visible');
  });

  it('should reset the stopwatch to zero', () => {
    cy.get('[data-testid="start-button"]').click();
    cy.wait(200);

    cy.get('[data-testid="reset-button"]').click();

    cy.get('[data-testid="start-button"]').should('contain.text', 'Start');
    cy.get('[data-testid="reset-button"]').should('be.disabled');
  });

  it('should record laps while running', () => {
    cy.get('[data-testid="start-button"]').click();
    cy.wait(100);

    cy.get('[data-testid="lap-button"]').click();
    cy.get('[data-testid="lap-list"]').should('be.visible');
    cy.get('[data-testid="lap-row-1"]').should('be.visible');

    cy.wait(100);
    cy.get('[data-testid="lap-button"]').click();
    cy.get('[data-testid="lap-row-2"]').should('be.visible');
  });

  it('should clear laps when clicking clear laps button', () => {
    cy.get('[data-testid="start-button"]').click();
    cy.wait(100);
    cy.get('[data-testid="lap-button"]').click();

    cy.get('[data-testid="pause-button"]').click();
    cy.get('[data-testid="clear-laps-button"]').click();

    cy.get('[data-testid="lap-list"]').should('not.exist');
  });

  it('should clear laps on reset', () => {
    cy.get('[data-testid="start-button"]').click();
    cy.wait(100);
    cy.get('[data-testid="lap-button"]').click();

    cy.get('[data-testid="reset-button"]').click();
    cy.get('[data-testid="lap-list"]').should('not.exist');
  });

  it('should display the analog clock', () => {
    cy.get('[data-testid="analog-clock"]').should('be.visible');
    cy.get('[data-testid="analog-clock"] svg').should('exist');
  });

  it('should not break when pressing start multiple times rapidly', () => {
    cy.get('[data-testid="start-button"]').click();
    cy.get('[data-testid="pause-button"]').click();
    cy.get('[data-testid="start-button"]').click();
    cy.get('[data-testid="pause-button"]').click();
    cy.get('[data-testid="start-button"]').click();

    cy.wait(200);

    cy.get('[data-testid="stopwatch-display"]').should('be.visible');
    cy.get('[data-testid="pause-button"]').should('be.visible');
  });
});

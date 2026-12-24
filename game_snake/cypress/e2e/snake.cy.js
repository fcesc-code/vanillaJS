// state is a top level const of snake.js, so it is not a property of window
const getState = (win) => win.eval('state');

describe('Snake game', () => {
  beforeEach(() => {
    cy.visit('snake.html');
  })

  describe('Main page', () => {
    it('Starts a game with 3 lives and no points', () => {
      cy.get('#life').should('have.text', '3');
      cy.get('#points').should('have.text', '0');
      cy.window().then((win) => {
        expect(getState(win).game.started).to.equal(true);
      });
    })
  })

  describe('Keyboard test suite', () => {
    const KEYS = [
      { key: '{leftArrow}', name: 'left arrow', vx: -1, vy: 0 },
      { key: '{upArrow}', name: 'up arrow', vx: 0, vy: -1 },
      { key: '{rightArrow}', name: 'right arrow', vx: 1, vy: 0 },
      { key: '{downArrow}', name: 'down arrow', vx: 0, vy: 1 }
    ];

    KEYS.forEach(({ key, name, vx, vy }) => {
      it(`Pressing the ${name} should set velocity to x: ${vx}, y: ${vy}`, () => {
        cy.get('body').type(key);
        cy.window().then((win) => {
          expect(getState(win).vx).to.equal(vx);
          expect(getState(win).vy).to.equal(vy);
        });
      })
    })
  })
})

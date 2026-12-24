const { DOM_ELEMENTS } = require('./calculator-STATE.js');
const { SESSIONDATA, numbers, constants } = require('./calculator-CALCULUS.js');

describe('Calculator test suite', ()=>{

  let screen;

  beforeAll(()=>{
    // the page shares this between its scripts as a global
    global.DOM_ELEMENTS = DOM_ELEMENTS;
  })

  afterAll(()=>{
    delete global.DOM_ELEMENTS;
  })

  beforeEach(()=>{
    screen = document.createElement('div');
    DOM_ELEMENTS.set('el_screen_calc', screen);
    SESSIONDATA.current = 0;
  })

  // describe('1 - Test set for DOM operations', ()=>{
  
  // })

  describe('2 - Test set for constants and number formatting', ()=>{
  
    describe('2.1 - Number function', ()=>{

      it('2.1.1 - test numbers input display - add input number to right to current number', ()=>{
        SESSIONDATA.current = 5;

        numbers('1');

        expect(Number(SESSIONDATA.current)).toBe(51);
        expect(screen.innerHTML).toBe('51');
      })

      it('2.1.2 - test numbers input display - add 0 to the right to current number', ()=>{
        SESSIONDATA.current = 5;

        numbers('0');

        expect(Number(SESSIONDATA.current)).toBe(50);
        expect(screen.innerHTML).toBe('50');
      })

    })

    describe('2.2 - Constants function', ()=>{

      it('2.2.1 - test PI constant', ()=>{
        constants('pi');

        expect(SESSIONDATA.current).toBe(Math.PI);
        expect(screen.innerHTML).toBe(String(Math.PI));
      })

    })

  })

  // describe('3 - Test set for history record + undo functionality', ()=>{
  
  // })

})

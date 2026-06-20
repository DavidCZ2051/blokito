import * as Blockly from 'blockly'

Blockly.defineBlocksWithJsonArray([
  {
    type: 'lcd_print_text',
    message0: 'LCD print %1 at line %2',
    args0: [
      {
        type: 'input_value',
        name: 'TEXT',
        check: 'String',
      },
      {
        type: 'field_number',
        name: 'LINE',
        value: 0,
        min: 0,
        max: 3,
      },
    ],
    style: 'peripheral_blocks',
    previousStatement: null,
    nextStatement: null,
    tooltip: 'Print text on the LCD display',
    helpUrl: '',
  },
  {
    type: 'lcd_clear',
    message0: 'LCD clear',
    previousStatement: null,
    nextStatement: null,
    colour: 230,
    tooltip: 'Clear the LCD display',
  },
]);
export const toolbox = {
  kind: "categoryToolbox",
  contents: [
    {
      kind: "category",
      name: "Logic",
      colour: "210",   
      contents: [
            { kind: "block", type: "controls_if" },
            { kind: "block", type: "logic_compare" },
            { kind: "block", type: "logic_operation" },
            { kind: "block", type: "logic_negate" },
            { kind: "block", type: "logic_boolean" },
            { kind: "block", type: "logic_null" }
        ],
    },
    {
      kind: "category",
      name: "Loops",
      colour: "120",
      contents: [
            { kind: "block", type: "controls_repeat_ext" },
            { kind: "block", type: "controls_whileUntil" },
            { kind: "block", type: "controls_for" },
            { kind: "block", type: "controls_forEach" }
        ],
    },
    {
        kind: "category",
        name: "Controls",
        colour: "0",
        contents: [
                { kind: "block", type: "program_start" }
          ],
    },
    {
      kind: "category",
      name: "Math",
      colour: "230",
      contents: [
            { kind: "block", type: "math_number" },
            { kind: "block", type: "math_arithmetic" },
            { kind: "block", type: "math_single" },
            { kind: "block", type: "math_trig" },
            { kind: "block", type: "math_constant" },
            { kind: "block", type: "math_number_property" },
            { kind: "block", type: "math_round" },
            { kind: "block", type: "math_modulo" },
            { kind: "block", type: "math_random_int" },
            { kind: "block", type: "math_random_float" }
        ],
    },
    {
      kind: "category",
      name: "Text",
      colour: "160",
      contents: [
            { kind: "block", type: "text" },
            { kind: "block", type: "text_join" },
            { kind: "block", type: "text_append" },
            { kind: "block", type: "text_length" },
            { kind: "block", type: "text_isEmpty" },
            { kind: "block", type: "text_indexOf" },
            { kind: "block", type: "text_charAt" },
            { kind: "block", type: "text_getSubstring" },
            { kind: "block", type: "text_changeCase" },
            { kind: "block", type: "text_trim" }
        ],
    },
    {
      kind: "category",
      name: "Variables",
      colour: "330",
      custom: "VARIABLE",
    },
    {
      kind: "category",
      name: "Functions",
      colour: "290",
      custom: "PROCEDURE",
    },
    {
      kind: "category",
      name: "LCD",
      colour: "230",
      contents: [
        { kind: "block", type: "lcd_clear" }],
    },
    {
      kind: "category",
      name: "DHT11",
      colour: "230",
      contents: [
        { kind: "block", type: "dht11_create" },
        { kind: "block", type: "dht11_read" },
        { kind: "block", type: "dht11_get_temperature" },
        { kind: "block", type: "dht11_get_humidity" }
       ],
    },
    // you'll add custom peripheral categories/blocks here later
  ],
};

import * as Blockly from 'blockly';

export const blokitoTheme = Blockly.Theme.defineTheme('blokitoTheme', {
  name: 'blokitoTheme',
  base: Blockly.Themes.Classic,
  blockStyles: {
    logic_blocks: { colourPrimary: '#4C97FF' },
    loop_blocks: { colourPrimary: '#FFAB19' },
    peripheral_blocks: {
      colourPrimary: '#9966FF',
      colourSecondary: '#774DCB',
      colourTertiary: '#774DCB',
    },
    control_blocks: {
      colourPrimary: '#FF6680',
      hat: 'cap',
    },
  },
  categoryStyles: {
    logic_category: { colour: '#4C97FF' },
    loops_category: { colour: '#FFAB19' },
    peripherals_category: { colour: '#9966FF' },
  },
  componentStyles: {
    workspaceBackgroundColour: '#F9F9F9',
    toolboxBackgroundColour: '#FFFFFF',
    toolboxForegroundColour: '#000000',
    flyoutBackgroundColour: '#F5F5F5',
    scrollbarColour: '#CECECE',
  },
  fontStyle: {
    family: 'Roboto, sans-serif',
    weight: 'normal',
    size: 12,
  },
});
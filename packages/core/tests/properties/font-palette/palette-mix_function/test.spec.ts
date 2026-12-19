/* eslint-disable sort/object-properties */
import { stripIndent } from 'common-tags';

import { messages } from '~/messages';
import { getTestRule } from '~/test_utils';

const testRule = getTestRule();

testRule({
  config: [
    true,
    {
      allow: {
        features: ['properties', 'properties.font-palette'],
      },
      browserslist: 'ie 8',
    },
  ],
  reject: [
    {
      code: stripIndent`
        #id { font-palette: palette-mix(1px); }
      `,
      line: 1,
      column: 21,
      endLine: 1,
      endColumn: 37,
      message: messages.rejected(
        'properties.font-palette.palette-mix_function',
        '"palette-mix()" function specified as font-palette',
        'IE 8. See https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/font-palette/palette-mix',
        '',
      ),
    },
  ],
});

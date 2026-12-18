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
        features: ['types'],
      },
      browserslist: 'ie 8',
    },
  ],
  reject: [
    {
      code: stripIndent`
        #id { transform: rotate(45deg); }
      `,
      line: 1,
      column: 7,
      endLine: 1,
      endColumn: 16,
      message: messages.rejected(
        'properties.transform',
        '"transform" property',
        'IE 8. See https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/transform',
        '',
      ),
    },
    {
      code: stripIndent`
        #id { transform: rotate(45deg); }
      `,
      line: 1,
      column: 18,
      endLine: 1,
      endColumn: 31,
      message: messages.rejected(
        'types.transform-function.rotate',
        '"rotate()" function',
        'IE 8. See https://developer.mozilla.org/docs/Web/CSS/Reference/Values/transform-function/rotate',
        '',
      ),
    },
    {
      code: stripIndent`
        #id { transform: rotate(45deg); }
      `,
      line: 1,
      column: 27,
      endLine: 1,
      endColumn: 30,
      message: messages.rejected(
        'types.angle.deg',
        '"deg" unit',
        'IE 8. See https://developer.mozilla.org/docs/Web/CSS/Reference/Values/angle',
        '',
      ),
    },
  ],
});

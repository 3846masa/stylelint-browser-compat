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
        features: ['properties.background-color'],
      },
      browserslist: 'ie 8',
    },
  ],
  reject: [
    {
      code: stripIndent`
        #id {
          background-color: currentColor;
        }
      `,
      line: 2,
      column: 21,
      endLine: 2,
      endColumn: 33,
      message: messages.rejected(
        'types.color.currentcolor',
        '"currentColor" value',
        'IE 8',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Values/color_value',
      ),
    },
    {
      code: stripIndent`
        #id {
          background-color: currentColor;
        }
      `,
      line: 2,
      column: 21,
      endLine: 2,
      endColumn: 33,
      message: messages.rejected(
        'properties.background-color.currentColor',
        '"currentColor" value specified as background-color',
        'IE 8',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/background-color',
      ),
    },
  ],
});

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
        features: ['properties.border'],
      },
      browserslist: 'ie 8',
    },
  ],
  reject: [
    {
      code: stripIndent`
        #id {
          border: currentColor;
        }
      `,
      line: 2,
      column: 11,
      endLine: 2,
      endColumn: 23,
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
          border: currentColor;
        }
      `,
      line: 2,
      column: 11,
      endLine: 2,
      endColumn: 23,
      message: messages.rejected(
        'properties.border.currentColor',
        '"currentColor" value specified as border',
        'IE 8',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/border',
      ),
    },
  ],
});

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
        features: ['properties.border-left-color'],
      },
      browserslist: 'ie 8',
    },
  ],
  reject: [
    {
      code: stripIndent`
        #id {
          border-left-color: currentColor;
        }
      `,
      line: 2,
      column: 22,
      endLine: 2,
      endColumn: 34,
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
          border-left-color: currentColor;
        }
      `,
      line: 2,
      column: 22,
      endLine: 2,
      endColumn: 34,
      message: messages.rejected(
        'properties.border-left-color.currentColor',
        '"currentColor" value specified as border-left-color',
        'IE 8',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/border-left-color',
      ),
    },
  ],
});

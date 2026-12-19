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
        features: ['properties.border-color'],
      },
      browserslist: 'ie 8',
    },
  ],
  reject: [
    {
      code: stripIndent`
        #id {
          border-color: currentColor;
        }
      `,
      line: 2,
      column: 17,
      endLine: 2,
      endColumn: 29,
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
          border-color: currentColor;
        }
      `,
      line: 2,
      column: 17,
      endLine: 2,
      endColumn: 29,
      message: messages.rejected(
        'properties.border-color.currentColor',
        '"currentColor" value specified as border-color',
        'IE 8',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/border-color',
      ),
    },
  ],
});

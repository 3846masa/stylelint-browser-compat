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
        features: ['properties.outline-color'],
      },
      browserslist: 'ie 8',
    },
  ],
  reject: [
    {
      code: stripIndent`
        #id {
          outline-color: currentColor;
        }
      `,
      line: 2,
      column: 18,
      endLine: 2,
      endColumn: 30,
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
          outline-color: currentColor;
        }
      `,
      line: 2,
      column: 18,
      endLine: 2,
      endColumn: 30,
      message: messages.rejected(
        'properties.outline-color.currentColor',
        '"currentColor" value specified as outline-color',
        'IE 8',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/outline-color',
      ),
    },
  ],
});

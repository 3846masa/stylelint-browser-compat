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
        features: ['properties.outline'],
      },
      browserslist: 'ie 8',
    },
  ],
  reject: [
    {
      code: stripIndent`
        #id {
          outline: currentColor;
        }
      `,
      line: 2,
      column: 12,
      endLine: 2,
      endColumn: 24,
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
          outline: currentColor;
        }
      `,
      line: 2,
      column: 12,
      endLine: 2,
      endColumn: 24,
      message: messages.rejected(
        'properties.outline.currentColor',
        '"currentColor" value specified as outline',
        'IE 8',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/outline',
      ),
    },
  ],
});

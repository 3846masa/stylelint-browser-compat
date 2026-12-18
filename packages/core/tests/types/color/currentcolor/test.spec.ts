/* eslint-disable sort/object-properties */
import { stripIndent } from 'common-tags';

import { messages } from '~/messages';
import { getTestRule } from '~/test_utils';

const testRule = getTestRule();

testRule({
  config: [true, { browserslist: 'ie 8' }],
  reject: [
    {
      code: stripIndent`
        #id {
          color: currentcolor;
        }
      `,
      line: 2,
      column: 10,
      endLine: 2,
      endColumn: 22,
      message: messages.rejected(
        'types.color.currentcolor',
        '"currentcolor" value',
        'IE 8',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Values/color_value',
      ),
    },
    {
      code: stripIndent`
        #id {
          color: currentcolor;
        }
      `,
      line: 2,
      column: 10,
      endLine: 2,
      endColumn: 22,
      message: messages.rejected(
        'properties.color.currentColor',
        '"currentcolor" value specified as color',
        'IE 8',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/color',
      ),
    },
    {
      code: stripIndent`
        #id {
          color: currentColor;
        }
      `,
      line: 2,
      column: 10,
      endLine: 2,
      endColumn: 22,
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
          color: currentColor;
        }
      `,
      line: 2,
      column: 10,
      endLine: 2,
      endColumn: 22,
      message: messages.rejected(
        'properties.color.currentColor',
        '"currentColor" value specified as color',
        'IE 8',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/color',
      ),
    },
  ],
});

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
        features: ['properties.background-blend-mode'],
      },
      browserslist: 'ie 8',
    },
  ],
  reject: [
    {
      code: stripIndent`
        #id {
          background-blend-mode: color-dodge;
        }
      `,
      line: 2,
      column: 26,
      endLine: 2,
      endColumn: 37,
      message: messages.rejected(
        'types.blend-mode',
        '"color-dodge" value',
        'IE 8',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Values/blend-mode',
      ),
    },
    {
      code: stripIndent`
        #id {
          background-blend-mode: color-dodge;
        }
      `,
      line: 2,
      column: 26,
      endLine: 2,
      endColumn: 37,
      message: messages.rejected(
        'properties.background-blend-mode.color-dodge',
        '"color-dodge" value specified as background-blend-mode',
        'IE 8',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/background-blend-mode',
      ),
    },
  ],
});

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
          background-position: center, center;
        }
      `,
      line: 2,
      column: 24,
      endLine: 2,
      endColumn: 30,
      message: messages.rejected(
        'properties.background-position.center',
        '"center" value specified as background-position',
        'IE 8',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/background-position',
      ),
    },
    {
      code: stripIndent`
        #id {
          background-position: center, center;
        }
      `,
      line: 2,
      column: 24,
      endLine: 2,
      endColumn: 38,
      message: messages.rejected(
        'properties.background-position.multiple_backgrounds',
        'Multiple backgrounds',
        'IE 8',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/background-position',
      ),
    },
    {
      code: stripIndent`
        #id {
          background-position: center, center;
        }
      `,
      line: 2,
      column: 32,
      endLine: 2,
      endColumn: 38,
      message: messages.rejected(
        'properties.background-position.center',
        '"center" value specified as background-position',
        'IE 8',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/background-position',
      ),
    },
  ],
});

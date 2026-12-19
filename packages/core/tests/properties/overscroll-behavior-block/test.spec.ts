/* eslint-disable sort/object-properties */
import { stripIndent } from 'common-tags';

import { messages } from '~/messages';
import { getTestRule } from '~/test_utils';

const testRule = getTestRule();

testRule({
  config: [
    true,
    {
      browserslist: 'ie 6',
    },
  ],
  reject: [
    {
      code: stripIndent`
        #id {
          overscroll-behavior-block: auto;
        }
      `,
      line: 2,
      column: 3,
      endLine: 2,
      endColumn: 28,
      message: messages.rejected(
        'properties.overscroll-behavior-block',
        '"overscroll-behavior-block" property',
        'IE 6',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/overscroll-behavior-block',
      ),
    },
    {
      code: stripIndent`
        #id {
          overscroll-behavior-block: auto;
        }
      `,
      line: 2,
      column: 30,
      endLine: 2,
      endColumn: 34,
      message: messages.rejected(
        'properties.overscroll-behavior-block.auto',
        '"auto" value specified as overscroll-behavior-block',
        'IE 6',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/overscroll-behavior-block',
      ),
    },
  ],
});

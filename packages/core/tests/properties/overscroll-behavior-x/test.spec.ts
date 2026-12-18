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
          overscroll-behavior-x: auto;
        }
      `,
      line: 2,
      column: 3,
      endLine: 2,
      endColumn: 24,
      message: messages.rejected(
        'properties.overscroll-behavior-x',
        '"overscroll-behavior-x" property',
        'IE 6',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/overscroll-behavior-x',
      ),
    },
    {
      code: stripIndent`
        #id {
          overscroll-behavior-x: auto;
        }
      `,
      line: 2,
      column: 26,
      endLine: 2,
      endColumn: 30,
      message: messages.rejected(
        'properties.overscroll-behavior-x.auto',
        '"auto" value specified as overscroll-behavior-x',
        'IE 6',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/overscroll-behavior-x',
      ),
    },
  ],
});

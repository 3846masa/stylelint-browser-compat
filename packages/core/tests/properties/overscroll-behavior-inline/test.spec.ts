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
          overscroll-behavior-inline: auto;
        }
      `,
      line: 2,
      column: 3,
      endLine: 2,
      endColumn: 29,
      message: messages.rejected(
        'properties.overscroll-behavior-inline',
        '"overscroll-behavior-inline" property',
        'IE 6',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/overscroll-behavior-inline',
      ),
    },
    {
      code: stripIndent`
        #id {
          overscroll-behavior-inline: auto;
        }
      `,
      line: 2,
      column: 31,
      endLine: 2,
      endColumn: 35,
      message: messages.rejected(
        'properties.overscroll-behavior-inline.auto',
        '"auto" value specified as overscroll-behavior-inline',
        'IE 6',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/overscroll-behavior-inline',
      ),
    },
  ],
});

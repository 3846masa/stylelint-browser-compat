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
          font-synthesis-small-caps: auto;
        }
      `,
      line: 2,
      column: 3,
      endLine: 2,
      endColumn: 28,
      message: messages.rejected(
        'properties.font-synthesis-small-caps',
        '"font-synthesis-small-caps" property',
        'IE 6',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/font-synthesis-small-caps',
      ),
    },
    {
      code: stripIndent`
        #id {
          font-synthesis-small-caps: auto;
        }
      `,
      line: 2,
      column: 30,
      endLine: 2,
      endColumn: 34,
      message: messages.rejected(
        'properties.font-synthesis-small-caps.auto',
        '"auto" value specified as font-synthesis-small-caps',
        'IE 6',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/font-synthesis-small-caps',
      ),
    },
  ],
});

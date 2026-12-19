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
          font-synthesis: none;
        }
      `,
      line: 2,
      column: 3,
      endLine: 2,
      endColumn: 17,
      message: messages.rejected(
        'properties.font-synthesis',
        '"font-synthesis" property',
        'IE 6',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/font-synthesis',
      ),
    },
    {
      code: stripIndent`
        #id {
          font-synthesis: none;
        }
      `,
      line: 2,
      column: 19,
      endLine: 2,
      endColumn: 23,
      message: messages.rejected(
        'properties.font-synthesis.none',
        '"none" value specified as font-synthesis',
        'IE 6',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/font-synthesis',
      ),
    },
  ],
});

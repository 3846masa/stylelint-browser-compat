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
          grid-auto-rows: min-content;
        }
      `,
      line: 2,
      column: 3,
      endLine: 2,
      endColumn: 17,
      message: messages.rejected(
        'properties.grid-auto-rows',
        '"grid-auto-rows" property',
        'IE 6',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/grid-auto-rows',
      ),
    },
    {
      code: stripIndent`
        #id {
          grid-auto-rows: min-content;
        }
      `,
      line: 2,
      column: 19,
      endLine: 2,
      endColumn: 30,
      message: messages.rejected(
        'properties.grid-auto-rows.min-content',
        '"min-content" value specified as grid-auto-rows',
        'IE 6',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/grid-auto-rows',
      ),
    },
  ],
});

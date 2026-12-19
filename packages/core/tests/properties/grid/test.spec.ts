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
          grid: none;
        }
      `,
      line: 2,
      column: 3,
      endLine: 2,
      endColumn: 7,
      message: messages.rejected(
        'properties.grid',
        '"grid" property',
        'IE 6',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/grid',
      ),
    },
    {
      code: stripIndent`
        #id {
          grid: none;
        }
      `,
      line: 2,
      column: 9,
      endLine: 2,
      endColumn: 13,
      message: messages.rejected(
        'properties.grid.none',
        '"none" value specified as grid',
        'IE 6',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/grid',
      ),
    },
  ],
});

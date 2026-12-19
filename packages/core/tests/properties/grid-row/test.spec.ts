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
          grid-row: auto;
        }
      `,
      line: 2,
      column: 3,
      endLine: 2,
      endColumn: 11,
      message: messages.rejected(
        'properties.grid-row',
        '"grid-row" property',
        'IE 6',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/grid-row',
      ),
    },
    {
      code: stripIndent`
        #id {
          grid-row: auto;
        }
      `,
      line: 2,
      column: 13,
      endLine: 2,
      endColumn: 17,
      message: messages.rejected(
        'properties.grid-row.auto',
        '"auto" value specified as grid-row',
        'IE 6',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/grid-row',
      ),
    },
  ],
});

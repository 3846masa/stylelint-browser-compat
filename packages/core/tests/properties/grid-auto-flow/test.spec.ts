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
          grid-auto-flow: row;
        }
      `,
      line: 2,
      column: 3,
      endLine: 2,
      endColumn: 17,
      message: messages.rejected(
        'properties.grid-auto-flow',
        '"grid-auto-flow" property',
        'IE 6',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/grid-auto-flow',
      ),
    },
    {
      code: stripIndent`
        #id {
          grid-auto-flow: row;
        }
      `,
      line: 2,
      column: 19,
      endLine: 2,
      endColumn: 22,
      message: messages.rejected(
        'properties.grid-auto-flow.row',
        '"row" value specified as grid-auto-flow',
        'IE 6',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/grid-auto-flow',
      ),
    },
  ],
});

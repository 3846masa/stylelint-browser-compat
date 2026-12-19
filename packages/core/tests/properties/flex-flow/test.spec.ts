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
          flex-flow: row;
        }
      `,
      line: 2,
      column: 3,
      endLine: 2,
      endColumn: 12,
      message: messages.rejected(
        'properties.flex-flow',
        '"flex-flow" property',
        'IE 6',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/flex-flow',
      ),
    },
    {
      code: stripIndent`
        #id {
          flex-flow: row;
        }
      `,
      line: 2,
      column: 14,
      endLine: 2,
      endColumn: 17,
      message: messages.rejected(
        'properties.flex-flow.row',
        '"row" value specified as flex-flow',
        'IE 6',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/flex-flow',
      ),
    },
  ],
});

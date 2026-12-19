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
          grid-template-columns: none;
        }
      `,
      line: 2,
      column: 3,
      endLine: 2,
      endColumn: 24,
      message: messages.rejected(
        'properties.grid-template-columns',
        '"grid-template-columns" property',
        'IE 6',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/grid-template-columns',
      ),
    },
    {
      code: stripIndent`
        #id {
          grid-template-columns: none;
        }
      `,
      line: 2,
      column: 26,
      endLine: 2,
      endColumn: 30,
      message: messages.rejected(
        'properties.grid-template-columns.none',
        '"none" value specified as grid-template-columns',
        'IE 6',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/grid-template-columns',
      ),
    },
  ],
});

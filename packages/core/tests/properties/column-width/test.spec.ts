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
          column-width: auto;
        }
      `,
      line: 2,
      column: 3,
      endLine: 2,
      endColumn: 15,
      message: messages.rejected(
        'properties.column-width',
        '"column-width" property',
        'IE 6',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/column-width',
      ),
    },
    {
      code: stripIndent`
        #id {
          column-width: auto;
        }
      `,
      line: 2,
      column: 17,
      endLine: 2,
      endColumn: 21,
      message: messages.rejected(
        'properties.column-width.auto',
        '"auto" value specified as column-width',
        'IE 6',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/column-width',
      ),
    },
  ],
});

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
          column-span: none;
        }
      `,
      line: 2,
      column: 3,
      endLine: 2,
      endColumn: 14,
      message: messages.rejected(
        'properties.column-span',
        '"column-span" property',
        'IE 6',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/column-span',
      ),
    },
    {
      code: stripIndent`
        #id {
          column-span: none;
        }
      `,
      line: 2,
      column: 16,
      endLine: 2,
      endColumn: 20,
      message: messages.rejected(
        'properties.column-span.none',
        '"none" value specified as column-span',
        'IE 6',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/column-span',
      ),
    },
  ],
});

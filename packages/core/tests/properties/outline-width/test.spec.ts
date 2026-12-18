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
          outline-width: thin;
        }
      `,
      line: 2,
      column: 3,
      endLine: 2,
      endColumn: 16,
      message: messages.rejected(
        'properties.outline-width',
        '"outline-width" property',
        'IE 6',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/outline-width',
      ),
    },
    {
      code: stripIndent`
        #id {
          outline-width: thin;
        }
      `,
      line: 2,
      column: 18,
      endLine: 2,
      endColumn: 22,
      message: messages.rejected(
        'properties.outline-width.thin',
        '"thin" value specified as outline-width',
        'IE 6',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/outline-width',
      ),
    },
  ],
});

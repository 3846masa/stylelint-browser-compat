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
          inset-inline-end: 3px;
        }
      `,
      line: 2,
      column: 3,
      endLine: 2,
      endColumn: 19,
      message: messages.rejected(
        'properties.inset-inline-end',
        '"inset-inline-end" property',
        'IE 6',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/inset-inline-end',
      ),
    },
  ],
});

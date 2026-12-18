/* eslint-disable sort/object-properties */
import { stripIndent } from 'common-tags';

import { messages } from '~/messages';
import { getTestRule } from '~/test_utils';

const testRule = getTestRule();

testRule({
  config: [
    true,
    {
      browserslist: 'ie 8',
    },
  ],
  reject: [
    {
      code: stripIndent`
        #id { position-try-order: red; }
      `,
      line: 1,
      column: 7,
      endLine: 1,
      endColumn: 25,
      message: messages.rejected(
        'properties.position-try-order',
        '"position-try-order" property',
        'IE 8',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/position-try-order',
      ),
    },
  ],
});

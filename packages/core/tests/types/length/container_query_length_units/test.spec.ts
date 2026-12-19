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
        #id { width: 1cqw; }
      `,
      line: 1,
      column: 15,
      endLine: 1,
      endColumn: 18,
      message: messages.rejected(
        'types.length.container_query_length_units',
        '"cqw" unit',
        'IE 8',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Values/length',
      ),
    },
  ],
});

/* eslint-disable sort/object-properties */
import { stripIndent } from 'common-tags';

import { messages } from '~/messages';
import { getTestRule } from '~/test_utils';

const testRule = getTestRule();

testRule({
  config: [
    true,
    {
      allow: {
        features: ['types.attr'],
      },
      browserslist: 'ie 11',
    },
  ],
  reject: [
    {
      code: stripIndent`
        #id::before { content: attr(data-x raw-string); }
      `,
      line: 1,
      column: 36,
      endLine: 1,
      endColumn: 46,
      message: messages.rejected(
        'types.attr.raw-string',
        'raw-string for attr()',
        'IE 11',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Values/attr',
      ),
    },
  ],
});

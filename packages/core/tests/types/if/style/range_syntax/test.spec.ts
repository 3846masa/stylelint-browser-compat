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
        features: ['types.if', 'types.if.style'],
      },
      browserslist: 'ie 8',
    },
  ],
  reject: [
    {
      code: stripIndent`
        #id { width: if(style(--x > 1px): 10px); }
      `,
      line: 1,
      column: 17,
      endLine: 1,
      endColumn: 33,
      message: messages.rejected(
        'types.if.style.range_syntax',
        'range syntax in style() query',
        'IE 8',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Values/if',
      ),
    },
  ],
});

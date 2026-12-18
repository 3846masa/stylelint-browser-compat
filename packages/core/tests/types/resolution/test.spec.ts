/* eslint-disable sort/object-properties */
import { stripIndent } from 'common-tags';

import { messages } from '~/messages';
import { getTestRule } from '~/test_utils';

const testRule = getTestRule();

testRule({
  config: [true, { allow: { features: ['types'] }, browserslist: 'ie 8' }],
  reject: [
    {
      code: stripIndent`
        #id { image-resolution: 1dppx; }
      `,
      line: 1,
      column: 26,
      endLine: 1,
      endColumn: 30,
      message: messages.rejected(
        'types.resolution.dppx',
        '"dppx" unit',
        'IE 8',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Values/resolution',
      ),
    },
  ],
});

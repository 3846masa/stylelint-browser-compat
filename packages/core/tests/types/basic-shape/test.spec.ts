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
        features: ['types'],
      },
      browserslist: 'chrome 30',
    },
  ],
  reject: [
    {
      code: stripIndent`
        #id { clip-path: circle(10px); }
      `,
      line: 1,
      column: 18,
      endLine: 1,
      endColumn: 30,
      message: messages.rejected(
        'types.basic-shape.circle',
        '"circle()" function',
        'Chrome 30. See https://developer.mozilla.org/docs/Web/CSS/Reference/Values/basic-shape/circle',
        '',
      ),
    },
  ],
});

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
        features: ['types.basic-shape', 'types.basic-shape.circle'],
      },
      browserslist: 'chrome 30',
    },
  ],
  reject: [
    {
      code: stripIndent`
        #id { clip-path: circle(closest-corner); }
      `,
      line: 1,
      column: 25,
      endLine: 1,
      endColumn: 39,
      message: messages.rejected(
        'types.basic-shape.circle.closest-corner',
        '"closest-corner" for circle()',
        'Chrome 30',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Values/basic-shape/circle',
      ),
    },
  ],
});

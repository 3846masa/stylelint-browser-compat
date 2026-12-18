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
        #id { clip-path: circle(farthest-corner); }
      `,
      line: 1,
      column: 25,
      endLine: 1,
      endColumn: 40,
      message: messages.rejected(
        'types.basic-shape.circle.farthest-corner',
        '"farthest-corner" for circle()',
        'Chrome 30',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Values/basic-shape/circle',
      ),
    },
  ],
});

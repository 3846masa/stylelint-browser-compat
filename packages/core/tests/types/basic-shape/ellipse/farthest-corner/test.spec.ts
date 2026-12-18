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
        features: ['types.basic-shape', 'types.basic-shape.ellipse'],
      },
      browserslist: 'chrome 30',
    },
  ],
  reject: [
    {
      code: stripIndent`
        #id { clip-path: ellipse(farthest-corner); }
      `,
      line: 1,
      column: 26,
      endLine: 1,
      endColumn: 41,
      message: messages.rejected(
        'types.basic-shape.ellipse.farthest-corner',
        '"farthest-corner" for ellipse()',
        'Chrome 30',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Values/basic-shape/ellipse',
      ),
    },
  ],
});

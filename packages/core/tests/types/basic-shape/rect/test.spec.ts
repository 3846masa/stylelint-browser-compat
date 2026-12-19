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
        features: ['types', 'types.basic-shape'],
      },
      browserslist: 'chrome 30',
    },
  ],
  reject: [
    {
      code: stripIndent`
        #id { clip-path: rect(10px 10px 10px 10px); }
      `,
      line: 1,
      column: 18,
      endLine: 1,
      endColumn: 43,
      message: messages.rejected(
        'types.basic-shape.rect',
        'rect() function as basic shape',
        'Chrome 30. See https://developer.mozilla.org/docs/Web/CSS/Reference/Values/basic-shape/rect',
        '',
      ),
    },
  ],
});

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
        features: ['types', 'types.ray'],
      },
      browserslist: 'chrome 87',
    },
  ],
  reject: [
    {
      code: stripIndent`
        #id { offset-path: ray(45deg at center); }
      `,
      line: 1,
      column: 30,
      endLine: 1,
      endColumn: 32,
      message: messages.rejected(
        'types.ray.position',
        'at <position> in ray()',
        'Chrome 87. See https://developer.mozilla.org/docs/Web/CSS/Reference/Values/ray',
        '',
      ),
    },
  ],
});

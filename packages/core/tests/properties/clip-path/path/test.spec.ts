/* eslint-disable sort/object-properties */
import { stripIndent } from 'common-tags';

import { messages } from '~/messages';
import { getTestRule } from '~/test_utils';

const testRule = getTestRule();

testRule({
  config: [true, { allow: { features: ['types.basic-shape.path'] }, browserslist: 'firefox 70' }],
  reject: [
    {
      code: stripIndent`
        #id {
          clip-path: path("M 10 80 C 40 10, 65 10, 95 80 S 150 150, 180 80");
        }
      `,
      line: 2,
      column: 14,
      endLine: 2,
      endColumn: 69,
      message: messages.rejected(
        'properties.clip-path.path',
        '"path()" function specified as clip-path',
        'Firefox 70',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/clip-path',
      ),
    },
    {
      code: stripIndent`
        #id {
          clip-path: path("M 10 80 C 40 10, 65 10, 95 80 S 150 150, 180 80");
        }
      `,
      line: 2,
      column: 14,
      endLine: 2,
      endColumn: 69,
      message: messages.rejected(
        'types.basic-shape.path.clip-path',
        'path() function in clip-path',
        'Firefox 70',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/clip-path',
      ),
    },
  ],
});

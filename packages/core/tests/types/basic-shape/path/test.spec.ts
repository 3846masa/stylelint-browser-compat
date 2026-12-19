/* eslint-disable sort/object-properties */
import { stripIndent } from 'common-tags';

import { messages } from '~/messages';
import { getTestRule } from '~/test_utils';

const testRule = getTestRule();

testRule({
  config: [true, { allow: { features: ['properties.clip-path.path'] }, browserslist: 'chrome 45' }],
  reject: [
    {
      code: stripIndent`
        #id {
          clip-path: path('M 50,245 A 160,160 0,0,1 360,120 z');
        }
      `,
      line: 2,
      column: 14,
      endLine: 2,
      endColumn: 56,
      message: messages.rejected(
        'types.basic-shape.path',
        '"path()" function',
        'Chrome 45',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Values/basic-shape/path',
      ),
    },
    {
      code: stripIndent`
        #id {
          clip-path: path('M 50,245 A 160,160 0,0,1 360,120 z');
        }
      `,
      line: 2,
      column: 14,
      endLine: 2,
      endColumn: 56,
      message: messages.rejected(
        'types.basic-shape.path.clip-path',
        'path() function in clip-path',
        'Chrome 45',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/clip-path',
      ),
    },
  ],
});

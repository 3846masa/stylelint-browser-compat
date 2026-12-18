/* eslint-disable sort/object-properties */
import { stripIndent } from 'common-tags';

import { messages } from '~/messages';
import { getTestRule } from '~/test_utils';

const testRule = getTestRule();

testRule({
  config: [true, { allow: { features: ['properties', 'properties.offset-path'] }, browserslist: 'chrome 42' }],
  reject: [
    {
      code: stripIndent`
        #id {
          offset-path: circle(10px);
        }
      `,
      line: 2,
      column: 16,
      endLine: 2,
      endColumn: 28,
      message: messages.rejected(
        'properties.offset-path.basic_shape',
        'basic shape for offset-path',
        'Chrome 42',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/offset-path',
      ),
    },
  ],
});

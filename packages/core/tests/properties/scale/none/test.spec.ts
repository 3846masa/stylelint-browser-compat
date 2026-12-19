import { stripIndent } from 'common-tags';

import { messages } from '~/messages';
import { getTestRule } from '~/test_utils';

const testRule = getTestRule();

testRule({
  config: [true, { allow: { features: ['properties.scale'] }, browserslist: 'chrome 103' }],
  reject: [
    {
      code: stripIndent`
        #id {
          scale: none(1px);
        }
      `,
      column: 10,
      endColumn: 19,
      endLine: 2,
      line: 2,
      message: messages.rejected(
        'properties.scale.none',
        '"none()" function specified as scale',
        'Chrome 103',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/scale',
      ),
    },
  ],
});

import { stripIndent } from 'common-tags';

import { messages } from '~/messages';
import { getTestRule } from '~/test_utils';

const testRule = getTestRule();

testRule({
  config: [true, { allow: { features: ['properties.rotate'] }, browserslist: 'chrome 103' }],
  reject: [
    {
      code: stripIndent`
        #id {
          rotate: none(1px);
        }
      `,
      column: 11,
      endColumn: 20,
      endLine: 2,
      line: 2,
      message: messages.rejected(
        'properties.rotate.none',
        '"none()" function specified as rotate',
        'Chrome 103',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/rotate',
      ),
    },
  ],
});

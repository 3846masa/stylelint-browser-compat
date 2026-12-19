import { stripIndent } from 'common-tags';

import { messages } from '~/messages';
import { getTestRule } from '~/test_utils';

const testRule = getTestRule();

testRule({
  config: [true, { allow: { features: ['properties.shape-outside'] }, browserslist: 'chrome 36' }],
  reject: [
    {
      code: stripIndent`
        #id {
          shape-outside: none(1px);
        }
      `,
      column: 18,
      endColumn: 27,
      endLine: 2,
      line: 2,
      message: messages.rejected(
        'properties.shape-outside.none',
        '"none()" function specified as shape-outside',
        'Chrome 36',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/shape-outside',
      ),
    },
  ],
});

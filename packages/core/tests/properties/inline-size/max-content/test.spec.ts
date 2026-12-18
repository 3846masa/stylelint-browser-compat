import { stripIndent } from 'common-tags';

import { messages } from '~/messages';
import { getTestRule } from '~/test_utils';

const testRule = getTestRule();

testRule({
  config: [true, { allow: { features: ['properties.inline-size'] }, browserslist: 'chrome 56' }],
  reject: [
    {
      code: stripIndent`
        #id {
          inline-size: max-content(1px);
        }
      `,
      column: 16,
      endColumn: 32,
      endLine: 2,
      line: 2,
      message: messages.rejected(
        'properties.inline-size.max-content',
        '"max-content()" function specified as inline-size',
        'Chrome 56',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/inline-size',
      ),
    },
  ],
});

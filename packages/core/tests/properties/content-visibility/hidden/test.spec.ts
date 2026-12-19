import { stripIndent } from 'common-tags';

import { messages } from '~/messages';
import { getTestRule } from '~/test_utils';

const testRule = getTestRule();

testRule({
  config: [true, { allow: { features: ['properties.content-visibility'] }, browserslist: 'chrome 84' }],
  reject: [
    {
      code: stripIndent`
        #id {
          content-visibility: hidden(1px);
        }
      `,
      column: 23,
      endColumn: 34,
      endLine: 2,
      line: 2,
      message: messages.rejected(
        'properties.content-visibility.hidden',
        '"hidden()" function specified as content-visibility',
        'Chrome 84',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/content-visibility',
      ),
    },
  ],
});

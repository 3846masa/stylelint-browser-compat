import { stripIndent } from 'common-tags';

import { messages } from '~/messages';
import { getTestRule } from '~/test_utils';

const testRule = getTestRule();

testRule({
  config: [true, { allow: { features: ['properties.hanging-punctuation'] }, browserslist: 'safari 9.1' }],
  reject: [
    {
      code: stripIndent`
        #id {
          hanging-punctuation: last(1px);
        }
      `,
      column: 24,
      endColumn: 33,
      endLine: 2,
      line: 2,
      message: messages.rejected(
        'properties.hanging-punctuation.last',
        '"last()" function specified as hanging-punctuation',
        'Safari 9.1',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/hanging-punctuation',
      ),
    },
  ],
});

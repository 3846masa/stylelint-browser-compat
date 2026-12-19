import { stripIndent } from 'common-tags';

import { messages } from '~/messages';
import { getTestRule } from '~/test_utils';

const testRule = getTestRule();

testRule({
  config: [true, { allow: { features: ['properties.speak-as'] }, browserslist: 'safari 11' }],
  reject: [
    {
      code: stripIndent`
        #id {
          speak-as: no-punctuation(1px);
        }
      `,
      column: 13,
      endColumn: 32,
      endLine: 2,
      line: 2,
      message: messages.rejected(
        'properties.speak-as.no-punctuation',
        '"no-punctuation()" function specified as speak-as',
        'Safari 11',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/speak-as',
      ),
    },
  ],
});

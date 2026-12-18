import { stripIndent } from 'common-tags';

import { messages } from '~/messages';
import { getTestRule } from '~/test_utils';

const testRule = getTestRule();

testRule({
  config: [true, { allow: { features: ['properties.word-spacing'] }, browserslist: 'ie 5.5' }],
  reject: [
    {
      code: stripIndent`
        #id {
          word-spacing: normal(1px);
        }
      `,
      column: 17,
      endColumn: 28,
      endLine: 2,
      line: 2,
      message: messages.rejected(
        'properties.word-spacing.normal',
        '"normal()" function specified as word-spacing',
        'IE 5.5',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/word-spacing',
      ),
    },
  ],
});

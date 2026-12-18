import { stripIndent } from 'common-tags';

import { messages } from '~/messages';
import { getTestRule } from '~/test_utils';

const testRule = getTestRule();

testRule({
  config: [true, { browserslist: 'chrome 144' }],
  reject: [
    {
      code: stripIndent`
        #id {
          word-spacing: percentages;
        }
      `,
      column: 17,
      endColumn: 28,
      endLine: 2,
      line: 2,
      message: messages.rejected(
        'properties.word-spacing.percentages',
        '"percentages" value specified as word-spacing',
        'Chrome 144',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/word-spacing',
      ),
    },
  ],
});

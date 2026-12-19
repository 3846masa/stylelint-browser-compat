import { stripIndent } from 'common-tags';

import { messages } from '~/messages';
import { getTestRule } from '~/test_utils';

const testRule = getTestRule();

testRule({
  config: [true, { allow: { features: ['properties.margin-trim'] }, browserslist: 'chrome 154' }],
  reject: [
    {
      code: stripIndent`
        #id {
          margin-trim: block-start(1px);
        }
      `,
      column: 16,
      endColumn: 32,
      endLine: 2,
      line: 2,
      message: messages.rejected(
        'properties.margin-trim.block-start',
        '"block-start()" function specified as margin-trim',
        'Chrome 154',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/margin-trim',
      ),
    },
  ],
});

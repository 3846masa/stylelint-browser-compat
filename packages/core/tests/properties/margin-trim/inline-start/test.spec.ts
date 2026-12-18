import { stripIndent } from 'common-tags';

import { messages } from '~/messages';
import { getTestRule } from '~/test_utils';

const testRule = getTestRule();

testRule({
  config: [true, { allow: { features: ['properties.margin-trim'] }, browserslist: 'safari 16.3' }],
  reject: [
    {
      code: stripIndent`
        #id {
          margin-trim: inline-start(1px);
        }
      `,
      column: 16,
      endColumn: 33,
      endLine: 2,
      line: 2,
      message: messages.rejected(
        'properties.margin-trim.inline-start',
        '"inline-start()" function specified as margin-trim',
        'Safari 16.3',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/margin-trim',
      ),
    },
  ],
});

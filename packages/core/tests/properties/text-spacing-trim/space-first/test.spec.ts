import { stripIndent } from 'common-tags';

import { messages } from '~/messages';
import { getTestRule } from '~/test_utils';

const testRule = getTestRule();

testRule({
  config: [true, { allow: { features: ['properties.text-spacing-trim'] }, browserslist: 'chrome 122' }],
  reject: [
    {
      code: stripIndent`
        #id {
          text-spacing-trim: space-first(1px);
        }
      `,
      column: 22,
      endColumn: 38,
      endLine: 2,
      line: 2,
      message: messages.rejected(
        'properties.text-spacing-trim.space-first',
        '"space-first()" function specified as text-spacing-trim',
        'Chrome 122',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/text-spacing-trim',
      ),
    },
  ],
});

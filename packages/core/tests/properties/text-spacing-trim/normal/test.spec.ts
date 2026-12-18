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
          text-spacing-trim: normal(1px);
        }
      `,
      column: 22,
      endColumn: 33,
      endLine: 2,
      line: 2,
      message: messages.rejected(
        'properties.text-spacing-trim.normal',
        '"normal()" function specified as text-spacing-trim',
        'Chrome 122',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/text-spacing-trim',
      ),
    },
  ],
});

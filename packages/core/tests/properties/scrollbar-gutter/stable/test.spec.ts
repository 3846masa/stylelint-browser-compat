import { stripIndent } from 'common-tags';

import { messages } from '~/messages';
import { getTestRule } from '~/test_utils';

const testRule = getTestRule();

testRule({
  config: [true, { allow: { features: ['properties.scrollbar-gutter'] }, browserslist: 'chrome 93' }],
  reject: [
    {
      code: stripIndent`
        #id {
          scrollbar-gutter: stable(1px);
        }
      `,
      column: 21,
      endColumn: 32,
      endLine: 2,
      line: 2,
      message: messages.rejected(
        'properties.scrollbar-gutter.stable',
        '"stable()" function specified as scrollbar-gutter',
        'Chrome 93',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/scrollbar-gutter',
      ),
    },
  ],
});

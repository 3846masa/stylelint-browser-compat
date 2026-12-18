import { stripIndent } from 'common-tags';

import { messages } from '~/messages';
import { getTestRule } from '~/test_utils';

const testRule = getTestRule();

testRule({
  config: [true, { allow: { features: ['properties.scrollbar-width'] }, browserslist: 'chrome 120' }],
  reject: [
    {
      code: stripIndent`
        #id {
          scrollbar-width: auto(1px);
        }
      `,
      column: 20,
      endColumn: 29,
      endLine: 2,
      line: 2,
      message: messages.rejected(
        'properties.scrollbar-width.auto',
        '"auto()" function specified as scrollbar-width',
        'Chrome 120',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/scrollbar-width',
      ),
    },
  ],
});

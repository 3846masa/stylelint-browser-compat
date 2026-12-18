import { stripIndent } from 'common-tags';

import { messages } from '~/messages';
import { getTestRule } from '~/test_utils';

const testRule = getTestRule();

testRule({
  config: [true, { allow: { features: ['properties.scroll-padding'] }, browserslist: 'chrome 68' }],
  reject: [
    {
      code: stripIndent`
        #id {
          scroll-padding: auto(1px);
        }
      `,
      column: 19,
      endColumn: 28,
      endLine: 2,
      line: 2,
      message: messages.rejected(
        'properties.scroll-padding.auto',
        '"auto()" function specified as scroll-padding',
        'Chrome 68',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/scroll-padding',
      ),
    },
  ],
});

import { stripIndent } from 'common-tags';

import { messages } from '~/messages';
import { getTestRule } from '~/test_utils';

const testRule = getTestRule();

testRule({
  config: [true, { allow: { features: ['properties.scroll-padding-block-start'] }, browserslist: 'chrome 68' }],
  reject: [
    {
      code: stripIndent`
        #id {
          scroll-padding-block-start: auto(1px);
        }
      `,
      column: 31,
      endColumn: 40,
      endLine: 2,
      line: 2,
      message: messages.rejected(
        'properties.scroll-padding-block-start.auto',
        '"auto()" function specified as scroll-padding-block-start',
        'Chrome 68',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/scroll-padding-block-start',
      ),
    },
  ],
});

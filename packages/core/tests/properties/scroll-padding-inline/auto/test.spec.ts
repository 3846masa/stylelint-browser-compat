import { stripIndent } from 'common-tags';

import { messages } from '~/messages';
import { getTestRule } from '~/test_utils';

const testRule = getTestRule();

testRule({
  config: [true, { allow: { features: ['properties.scroll-padding-inline'] }, browserslist: 'chrome 68' }],
  reject: [
    {
      code: stripIndent`
        #id {
          scroll-padding-inline: auto(1px);
        }
      `,
      column: 26,
      endColumn: 35,
      endLine: 2,
      line: 2,
      message: messages.rejected(
        'properties.scroll-padding-inline.auto',
        '"auto()" function specified as scroll-padding-inline',
        'Chrome 68',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/scroll-padding-inline',
      ),
    },
  ],
});

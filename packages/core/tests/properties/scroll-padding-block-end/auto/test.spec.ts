import { stripIndent } from 'common-tags';

import { messages } from '~/messages';
import { getTestRule } from '~/test_utils';

const testRule = getTestRule();

testRule({
  config: [true, { allow: { features: ['properties.scroll-padding-block-end'] }, browserslist: 'chrome 68' }],
  reject: [
    {
      code: stripIndent`
        #id {
          scroll-padding-block-end: auto(1px);
        }
      `,
      column: 29,
      endColumn: 38,
      endLine: 2,
      line: 2,
      message: messages.rejected(
        'properties.scroll-padding-block-end.auto',
        '"auto()" function specified as scroll-padding-block-end',
        'Chrome 68',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/scroll-padding-block-end',
      ),
    },
  ],
});

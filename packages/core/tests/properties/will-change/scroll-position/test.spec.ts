import { stripIndent } from 'common-tags';

import { messages } from '~/messages';
import { getTestRule } from '~/test_utils';

const testRule = getTestRule();

testRule({
  config: [true, { allow: { features: ['properties.will-change'] }, browserslist: 'chrome 35' }],
  reject: [
    {
      code: stripIndent`
        #id {
          will-change: scroll-position(1px);
        }
      `,
      column: 16,
      endColumn: 36,
      endLine: 2,
      line: 2,
      message: messages.rejected(
        'properties.will-change.scroll-position',
        '"scroll-position()" function specified as will-change',
        'Chrome 35',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/will-change',
      ),
    },
  ],
});

import { stripIndent } from 'common-tags';

import { messages } from '~/messages';
import { getTestRule } from '~/test_utils';

const testRule = getTestRule();

testRule({
  config: [true, { allow: { features: ['properties.scroll-snap-type'] }, browserslist: 'chrome 68' }],
  reject: [
    {
      code: stripIndent`
        #id {
          scroll-snap-type: inline(1px);
        }
      `,
      column: 21,
      endColumn: 32,
      endLine: 2,
      line: 2,
      message: messages.rejected(
        'properties.scroll-snap-type.inline',
        '"inline()" function specified as scroll-snap-type',
        'Chrome 68',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/scroll-snap-type',
      ),
    },
  ],
});

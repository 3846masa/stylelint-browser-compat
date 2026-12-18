import { stripIndent } from 'common-tags';

import { messages } from '~/messages';
import { getTestRule } from '~/test_utils';

const testRule = getTestRule();

testRule({
  config: [true, { allow: { features: ['properties.scroll-snap-align'] }, browserslist: 'chrome 68' }],
  reject: [
    {
      code: stripIndent`
        #id {
          scroll-snap-align: end(1px);
        }
      `,
      column: 22,
      endColumn: 30,
      endLine: 2,
      line: 2,
      message: messages.rejected(
        'properties.scroll-snap-align.end',
        '"end()" function specified as scroll-snap-align',
        'Chrome 68',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/scroll-snap-align',
      ),
    },
  ],
});

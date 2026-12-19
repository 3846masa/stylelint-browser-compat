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
          scroll-snap-type: x(1px);
        }
      `,
      column: 21,
      endColumn: 27,
      endLine: 2,
      line: 2,
      message: messages.rejected(
        'properties.scroll-snap-type.x',
        '"x()" function specified as scroll-snap-type',
        'Chrome 68',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/scroll-snap-type',
      ),
    },
  ],
});

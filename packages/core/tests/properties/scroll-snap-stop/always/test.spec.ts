import { stripIndent } from 'common-tags';

import { messages } from '~/messages';
import { getTestRule } from '~/test_utils';

const testRule = getTestRule();

testRule({
  config: [true, { allow: { features: ['properties.scroll-snap-stop'] }, browserslist: 'chrome 74' }],
  reject: [
    {
      code: stripIndent`
        #id {
          scroll-snap-stop: always(1px);
        }
      `,
      column: 21,
      endColumn: 32,
      endLine: 2,
      line: 2,
      message: messages.rejected(
        'properties.scroll-snap-stop.always',
        '"always()" function specified as scroll-snap-stop',
        'Chrome 74',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/scroll-snap-stop',
      ),
    },
  ],
});

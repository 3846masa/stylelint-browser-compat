import { stripIndent } from 'common-tags';

import { messages } from '~/messages';
import { getTestRule } from '~/test_utils';

const testRule = getTestRule();

testRule({
  config: [true, { browserslist: 'chrome 116' }],
  reject: [
    {
      code: stripIndent`
        #id {
          transition: transition-behavior;
        }
      `,
      column: 15,
      endColumn: 34,
      endLine: 2,
      line: 2,
      message: messages.rejected(
        'properties.transition.transition-behavior',
        '"transition-behavior" value specified as transition',
        'Chrome 116',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/transition',
      ),
    },
  ],
});

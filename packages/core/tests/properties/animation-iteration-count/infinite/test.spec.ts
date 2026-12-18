import { stripIndent } from 'common-tags';

import { messages } from '~/messages';
import { getTestRule } from '~/test_utils';

const testRule = getTestRule();

testRule({
  config: [true, { allow: { features: ['properties.animation-iteration-count'] }, browserslist: 'firefox 4' }],
  reject: [
    {
      code: stripIndent`
        #id {
          animation-iteration-count: infinite(1px);
        }
      `,
      column: 30,
      endColumn: 43,
      endLine: 2,
      line: 2,
      message: messages.rejected(
        'properties.animation-iteration-count.infinite',
        '"infinite()" function specified as animation-iteration-count',
        'Firefox 4',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/animation-iteration-count',
      ),
    },
  ],
});

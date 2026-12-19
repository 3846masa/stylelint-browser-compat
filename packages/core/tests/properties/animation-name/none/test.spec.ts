import { stripIndent } from 'common-tags';

import { messages } from '~/messages';
import { getTestRule } from '~/test_utils';

const testRule = getTestRule();

testRule({
  config: [true, { allow: { features: ['properties.animation-name'] }, browserslist: 'firefox 4' }],
  reject: [
    {
      code: stripIndent`
        #id {
          animation-name: none(1px);
        }
      `,
      column: 19,
      endColumn: 28,
      endLine: 2,
      line: 2,
      message: messages.rejected(
        'properties.animation-name.none',
        '"none()" function specified as animation-name',
        'Firefox 4',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/animation-name',
      ),
    },
  ],
});

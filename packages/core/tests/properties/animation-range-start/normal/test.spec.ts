import { stripIndent } from 'common-tags';

import { messages } from '~/messages';
import { getTestRule } from '~/test_utils';

const testRule = getTestRule();

testRule({
  config: [true, { allow: { features: ['properties.animation-range-start'] }, browserslist: 'chrome 114' }],
  reject: [
    {
      code: stripIndent`
        #id {
          animation-range-start: normal(1px);
        }
      `,
      column: 26,
      endColumn: 37,
      endLine: 2,
      line: 2,
      message: messages.rejected(
        'properties.animation-range-start.normal',
        '"normal()" function specified as animation-range-start',
        'Chrome 114',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/animation-range-start',
      ),
    },
  ],
});

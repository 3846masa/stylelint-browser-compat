import { stripIndent } from 'common-tags';

import { messages } from '~/messages';
import { getTestRule } from '~/test_utils';

const testRule = getTestRule();

testRule({
  config: [true, { allow: { features: ['properties.animation-range-end'] }, browserslist: 'chrome 114' }],
  reject: [
    {
      code: stripIndent`
        #id {
          animation-range-end: normal(1px);
        }
      `,
      column: 24,
      endColumn: 35,
      endLine: 2,
      line: 2,
      message: messages.rejected(
        'properties.animation-range-end.normal',
        '"normal()" function specified as animation-range-end',
        'Chrome 114',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/animation-range-end',
      ),
    },
  ],
});

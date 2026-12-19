import { stripIndent } from 'common-tags';

import { messages } from '~/messages';
import { getTestRule } from '~/test_utils';

const testRule = getTestRule();

testRule({
  config: [true, { browserslist: 'chrome 61' }],
  reject: [
    {
      code: stripIndent`
        #id {
          font-stretch: percentage;
        }
      `,
      column: 17,
      endColumn: 27,
      endLine: 2,
      line: 2,
      message: messages.rejected(
        'properties.font-stretch.percentage',
        '"percentage" value specified as font-stretch',
        'Chrome 61',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/font-stretch',
      ),
    },
  ],
});

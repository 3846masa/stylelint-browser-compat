import { stripIndent } from 'common-tags';

import { messages } from '~/messages';
import { getTestRule } from '~/test_utils';

const testRule = getTestRule();

testRule({
  config: [true, { browserslist: 'chrome 78' }],
  reject: [
    {
      code: stripIndent`
        #id {
          font-size: xxx-large;
        }
      `,
      column: 14,
      endColumn: 23,
      endLine: 2,
      line: 2,
      message: messages.rejected(
        'properties.font-size.xxx-large',
        '"xxx-large" value specified as font-size',
        'Chrome 78',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/font-size',
      ),
    },
  ],
});

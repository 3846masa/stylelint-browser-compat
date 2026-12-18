import { stripIndent } from 'common-tags';

import { messages } from '~/messages';
import { getTestRule } from '~/test_utils';

const testRule = getTestRule();

testRule({
  config: [true, { browserslist: 'chrome 107' }],
  reject: [
    {
      code: stripIndent`
        #id {
          break-before: avoid-page;
        }
      `,
      column: 17,
      endColumn: 27,
      endLine: 2,
      line: 2,
      message: messages.rejected(
        'properties.break-before.avoid-page',
        '"avoid-page" value specified as break-before',
        'Chrome 107',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/break-before',
      ),
    },
  ],
});

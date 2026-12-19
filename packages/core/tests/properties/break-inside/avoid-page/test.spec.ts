import { stripIndent } from 'common-tags';

import { messages } from '~/messages';
import { getTestRule } from '~/test_utils';

const testRule = getTestRule();

testRule({
  config: [true, { browserslist: 'firefox 91' }],
  reject: [
    {
      code: stripIndent`
        #id {
          break-inside: avoid-page;
        }
      `,
      column: 17,
      endColumn: 27,
      endLine: 2,
      line: 2,
      message: messages.rejected(
        'properties.break-inside.avoid-page',
        '"avoid-page" value specified as break-inside',
        'Firefox 91',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/break-inside',
      ),
    },
  ],
});

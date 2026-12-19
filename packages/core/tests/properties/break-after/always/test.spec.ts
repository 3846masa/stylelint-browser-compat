import { stripIndent } from 'common-tags';

import { messages } from '~/messages';
import { getTestRule } from '~/test_utils';

const testRule = getTestRule();

testRule({
  config: [true, { allow: { features: ['properties.break-after'] }, browserslist: 'firefox 64' }],
  reject: [
    {
      code: stripIndent`
        #id {
          break-after: always(1px);
        }
      `,
      column: 16,
      endColumn: 27,
      endLine: 2,
      line: 2,
      message: messages.rejected(
        'properties.break-after.always',
        '"always()" function specified as break-after',
        'Firefox 64',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/break-after',
      ),
    },
  ],
});

import { stripIndent } from 'common-tags';

import { messages } from '~/messages';
import { getTestRule } from '~/test_utils';

const testRule = getTestRule();

testRule({
  config: [true, { allow: { features: ['properties.break-before'] }, browserslist: 'firefox 64' }],
  reject: [
    {
      code: stripIndent`
        #id {
          break-before: always(1px);
        }
      `,
      column: 17,
      endColumn: 28,
      endLine: 2,
      line: 2,
      message: messages.rejected(
        'properties.break-before.always',
        '"always()" function specified as break-before',
        'Firefox 64',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/break-before',
      ),
    },
  ],
});

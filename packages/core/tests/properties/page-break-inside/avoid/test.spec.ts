import { stripIndent } from 'common-tags';

import { messages } from '~/messages';
import { getTestRule } from '~/test_utils';

const testRule = getTestRule();

testRule({
  config: [true, { allow: { features: ['properties.page-break-inside'] }, browserslist: 'firefox 18' }],
  reject: [
    {
      code: stripIndent`
        #id {
          page-break-inside: avoid(1px);
        }
      `,
      column: 22,
      endColumn: 32,
      endLine: 2,
      line: 2,
      message: messages.rejected(
        'properties.page-break-inside.avoid',
        '"avoid()" function specified as page-break-inside',
        'Firefox 18',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/page-break-inside',
      ),
    },
  ],
});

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
          break-after: avoid-page;
        }
      `,
      column: 16,
      endColumn: 26,
      endLine: 2,
      line: 2,
      message: messages.partiallySupported(
        'properties.break-after.avoid-page',
        '"avoid-page" value specified as break-after',
        'Chrome 107',
        'The value was recognized but had no effect on page-break avoidance when printing.',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/break-after',
      ),
    },
  ],
});

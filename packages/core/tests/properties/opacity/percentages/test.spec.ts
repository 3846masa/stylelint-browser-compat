import { stripIndent } from 'common-tags';

import { messages } from '~/messages';
import { getTestRule } from '~/test_utils';

const testRule = getTestRule();

testRule({
  config: [true, { browserslist: 'chrome 77' }],
  reject: [
    {
      code: stripIndent`
        #id {
          opacity: percentages;
        }
      `,
      column: 12,
      endColumn: 23,
      endLine: 2,
      line: 2,
      message: messages.rejected(
        'properties.opacity.percentages',
        '"percentages" value specified as opacity',
        'Chrome 77',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/opacity',
      ),
    },
  ],
});

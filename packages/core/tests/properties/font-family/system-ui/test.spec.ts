import { stripIndent } from 'common-tags';

import { messages } from '~/messages';
import { getTestRule } from '~/test_utils';

const testRule = getTestRule();

testRule({
  config: [true, { browserslist: 'chrome 55' }],
  reject: [
    {
      code: stripIndent`
        #id {
          font-family: system-ui;
        }
      `,
      column: 16,
      endColumn: 25,
      endLine: 2,
      line: 2,
      message: messages.rejected(
        'properties.font-family.system-ui',
        '"system-ui" value specified as font-family',
        'Chrome 55',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/font-family',
      ),
    },
  ],
});

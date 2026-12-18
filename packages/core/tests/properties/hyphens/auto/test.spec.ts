import { stripIndent } from 'common-tags';

import { messages } from '~/messages';
import { getTestRule } from '~/test_utils';

const testRule = getTestRule();

testRule({
  config: [true, { browserslist: 'chrome 87' }],
  reject: [
    {
      code: stripIndent`
        #id {
          hyphens: auto;
        }
      `,
      column: 12,
      endColumn: 16,
      endLine: 2,
      line: 2,
      message: messages.rejected(
        'properties.hyphens.auto',
        '"auto" value specified as hyphens',
        'Chrome 87',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/hyphens',
      ),
    },
  ],
});

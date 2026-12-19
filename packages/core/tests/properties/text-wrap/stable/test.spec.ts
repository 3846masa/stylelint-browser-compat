import { stripIndent } from 'common-tags';

import { messages } from '~/messages';
import { getTestRule } from '~/test_utils';

const testRule = getTestRule();

testRule({
  config: [true, { browserslist: 'chrome 129' }],
  reject: [
    {
      code: stripIndent`
        #id {
          text-wrap: stable;
        }
      `,
      column: 14,
      endColumn: 20,
      endLine: 2,
      line: 2,
      message: messages.rejected(
        'properties.text-wrap.stable',
        '"stable" value specified as text-wrap',
        'Chrome 129',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/text-wrap',
      ),
    },
  ],
});

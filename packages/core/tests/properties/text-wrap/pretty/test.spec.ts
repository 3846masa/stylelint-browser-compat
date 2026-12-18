import { stripIndent } from 'common-tags';

import { messages } from '~/messages';
import { getTestRule } from '~/test_utils';

const testRule = getTestRule();

testRule({
  config: [true, { browserslist: 'chrome 116' }],
  reject: [
    {
      code: stripIndent`
        #id {
          text-wrap: pretty;
        }
      `,
      column: 14,
      endColumn: 20,
      endLine: 2,
      line: 2,
      message: messages.rejected(
        'properties.text-wrap.pretty',
        '"pretty" value specified as text-wrap',
        'Chrome 116',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/text-wrap',
      ),
    },
  ],
});

/* eslint-disable sort/object-properties */
import { stripIndent } from 'common-tags';

import { messages } from '~/messages';
import { getTestRule } from '~/test_utils';

const testRule = getTestRule();

testRule({
  config: [true, { allow: { features: ['types', 'types.position'] }, browserslist: 'safari 6.1' }],
  reject: [
    {
      code: stripIndent`
        #id { background-position: left 10px top 20px; }
      `,
      line: 1,
      column: 28,
      endLine: 1,
      endColumn: 46,
      message: messages.rejected(
        'types.position.four_value_syntax',
        'four-value position syntax',
        'Safari 6.1',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Values/position_value',
      ),
    },
    {
      code: stripIndent`
        #id { background-position: left 10px top 20px; }
      `,
      line: 1,
      column: 28,
      endLine: 1,
      endColumn: 46,
      message: messages.rejected(
        'properties.background-position.side-relative_values',
        'side-relative values',
        'Safari 6.1',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/background-position',
      ),
    },
  ],
});

/* eslint-disable sort/object-properties */
import { stripIndent } from 'common-tags';

import { messages } from '~/messages';
import { getTestRule } from '~/test_utils';

const testRule = getTestRule();

testRule({
  config: [
    true,
    {
      allow: {
        features: ['properties', 'properties.align-items'],
      },
      browserslist: 'chrome 30',
    },
  ],
  reject: [
    {
      code: stripIndent`
        #id {
          display: flex;
          align-items: center;
        }
      `,
      line: 3,
      column: 3,
      endLine: 3,
      endColumn: 14,
      message: messages.rejected(
        'properties.align-items.context_flex',
        '"align-items" in flex layout',
        'Chrome 30. See https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/align-items',
        '',
      ),
    },
  ],
});

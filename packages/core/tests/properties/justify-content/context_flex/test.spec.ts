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
        features: ['properties', 'properties.justify-content'],
      },
      browserslist: 'chrome 30',
    },
  ],
  reject: [
    {
      code: stripIndent`
        #id {
          display: flex;
          justify-content: center;
        }
      `,
      line: 3,
      column: 3,
      endLine: 3,
      endColumn: 18,
      message: messages.rejected(
        'properties.justify-content.context_flex',
        '"justify-content" in flex layout',
        'Chrome 30. See https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/justify-content',
        '',
      ),
    },
  ],
});

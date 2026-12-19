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
        features: ['properties', 'properties.justify-items'],
      },
      browserslist: 'chrome 30',
    },
  ],
  reject: [
    {
      code: stripIndent`
        #id {
          display: flex;
          justify-items: center;
        }
      `,
      line: 3,
      column: 3,
      endLine: 3,
      endColumn: 16,
      message: messages.rejected(
        'properties.justify-items.context_flex',
        '"justify-items" in flex layout',
        'Chrome 30. See https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/justify-items',
        '',
      ),
    },
    {
      code: stripIndent`
        #id {
          display: flex;
          justify-items: center;
        }
      `,
      line: 3,
      column: 18,
      endLine: 3,
      endColumn: 24,
      message: messages.rejected(
        'properties.justify-items.center',
        '"center" value specified as justify-items',
        'Chrome 30. See https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/justify-items',
        '',
      ),
    },
  ],
});

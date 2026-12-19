import { stripIndent } from 'common-tags';

import { messages } from '~/messages';
import { getTestRule } from '~/test_utils';

const testRule = getTestRule();

testRule({
  config: [
    true,
    {
      allow: {
        features: ['at-rules.container'],
      },
      browserslist: 'chrome 100',
    },
  ],
  reject: [
    {
      code: stripIndent`
        @container style(--foo: red) {
          a {
            color: red;
          }
        }
      `,
      column: 12,
      endColumn: 29,
      endLine: 1,
      line: 1,
      message: messages.rejected(
        'at-rules.container.style_queries_for_custom_properties',
        'Style queries for custom properties',
        'Chrome 100',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/At-rules/@container',
      ),
    },
  ],
});

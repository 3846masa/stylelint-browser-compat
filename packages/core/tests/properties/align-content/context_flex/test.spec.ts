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
        features: ['properties', 'properties.align-content'],
      },
      browserslist: 'opera 12.1',
    },
  ],
  reject: [
    {
      code: stripIndent`
        #id {
          display: flex;
          align-content: center;
        }
      `,
      line: 3,
      column: 3,
      endLine: 3,
      endColumn: 16,
      message: messages.rejected(
        'properties.align-content.context_flex',
        '"align-content" in flex layout',
        'Opera 12.1. See https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/align-content',
        '',
      ),
    },
    {
      code: stripIndent`
        #id {
          display: flex;
          align-content: center;
        }
      `,
      line: 3,
      column: 18,
      endLine: 3,
      endColumn: 24,
      message: messages.rejected(
        'properties.align-content.center',
        '"center" value specified as align-content',
        'Opera 12.1. See https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/align-content',
        '',
      ),
    },
  ],
});
